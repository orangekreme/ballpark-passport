import { useState, useEffect } from 'react';

// ── Format helpers ────────────────────────────────────────────
function encodeState(state) {
  try { return btoa(JSON.stringify(state)); } catch { return ''; }
}

function decodeRaw(encoded) {
  try { return JSON.parse(atob(encoded)); } catch { return null; }
}

// ── Migration: old { v, d, n, w } → new [ { d, n, w } ] ─────
function migrate(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const out = {};
  for (const [id, val] of Object.entries(raw)) {
    if (Array.isArray(val)) {
      // Already new format — filter out any non-objects
      const visits = val.filter(v => v && typeof v === 'object');
      if (visits.length) out[id] = visits;
    } else if (val && typeof val === 'object' && val.v === true) {
      // Old format: { v: true, d, n, w }
      out[id] = [{ d: val.d || '', n: val.n || '', w: val.w || '' }];
    }
    // v === false or empty → omit (not visited)
  }
  return out;
}

// ─────────────────────────────────────────────────────────────
export function useTrackerState(initialData = {}) {
  const [state, setState] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('s');
    if (s) {
      const raw = decodeRaw(s);
      if (raw) return migrate(raw);
    }
    return migrate(initialData);
  });

  // Keep URL in sync
  useEffect(() => {
    const url = new URL(window.location.href);
    const encoded = encodeState(state);
    if (Object.keys(state).length === 0) {
      url.searchParams.delete('s');
    } else {
      url.searchParams.set('s', encoded);
    }
    window.history.replaceState(null, '', url.toString());
  }, [state]);

  /** Add a visit { d, n, w } to a park. */
  function addVisit(parkId, visitData) {
    setState(prev => ({
      ...prev,
      [parkId]: [...(prev[parkId] || []), visitData],
    }));
  }

  /** Remove the visit at index from a park. Removes the park key if empty. */
  function removeVisit(parkId, index) {
    setState(prev => {
      const visits = [...(prev[parkId] || [])];
      visits.splice(index, 1);
      if (visits.length === 0) {
        const next = { ...prev };
        delete next[parkId];
        return next;
      }
      return { ...prev, [parkId]: visits };
    });
  }

  // Park is visited if it has ≥1 visit entry
  const visitedCount = Object.values(state)
    .filter(v => Array.isArray(v) && v.length > 0).length;

  const shareUrl = window.location.href;

  return { state, addVisit, removeVisit, shareUrl, visitedCount };
}
