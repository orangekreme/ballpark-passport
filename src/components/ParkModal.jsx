import { useState, useEffect } from 'react';

function formatDisplay(d) {
  if (!d) return '—';
  const dt = new Date(d + 'T00:00:00');
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function ParkModal({ park, visitData, onAddVisit, onRemoveVisit, onClose }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newDate,  setNewDate]  = useState('');
  const [newWith,  setNewWith]  = useState('');
  const [newNotes, setNewNotes] = useState('');

  // Close on Escape
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Reset add-form when park changes
  useEffect(() => {
    setIsAdding(false);
    setNewDate(''); setNewWith(''); setNewNotes('');
  }, [park?.id]);

  if (!park) return null;

  // Sort chronologically for display, but keep the original index for removal
  const raw = Array.isArray(visitData) ? visitData : [];
  const visits = [...raw]
    .map((v, originalIndex) => ({ ...v, originalIndex }))
    .sort((a, b) => {
      if (!a.d && !b.d) return 0;
      if (!a.d) return 1;
      if (!b.d) return -1;
      return a.d.localeCompare(b.d);
    });

  function handleAdd() {
    onAddVisit(park.id, { d: newDate, w: newWith, n: newNotes });
    setIsAdding(false);
    setNewDate(''); setNewWith(''); setNewNotes('');
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">

        {/* Coloured band with team logo */}
        <div className="modal-header-band" style={{ background: park.color || '#1a221a' }}>
          <img className="modal-logo" src={park.logo} alt={park.team} />
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal-body">
          <div className="modal-park-name">{park.park}</div>
          <div className="modal-meta">
            <span>{park.team}</span>
            <span className="modal-meta-dot">·</span>
            <span>{park.city}</span>
            <span className="modal-meta-dot">·</span>
            <span>Est. {park.opened}</span>
          </div>

          {park.funFact && (
            <div className="modal-fun-fact">
              <span className="fun-fact-icon">📋</span>
              {park.funFact}
            </div>
          )}

          <div className="modal-divider" />

          {/* ── Visit log ───────────────────────────────── */}
          <div className="visit-log-header">
            <span className="visit-log-label">
              VISITS
              {visits.length > 0 && (
                <span className="visit-log-count"> ({visits.length})</span>
              )}
            </span>
          </div>

          {visits.length === 0 && !isAdding && (
            <p className="no-visits-msg">Not visited yet.</p>
          )}

          <div className="visit-log">
            {visits.map((v) => (
              <div key={v.originalIndex} className="visit-entry">
                <div className="visit-entry-top">
                  <span className="visit-entry-date">{formatDisplay(v.d)}</span>
                  {v.w && <span className="visit-entry-with">with {v.w}</span>}
                  <button
                    className="visit-remove"
                    onClick={() => onRemoveVisit(park.id, v.originalIndex)}
                    aria-label="Remove visit"
                  >✕</button>
                </div>
                {v.n && <p className="visit-entry-notes">{v.n}</p>}
              </div>
            ))}
          </div>

          {/* ── Add visit form / button ──────────────────── */}
          {isAdding ? (
            <div className="visit-add-form">
              <div className="field-group">
                <label htmlFor="new-date">DATE</label>
                <input
                  id="new-date"
                  type="date"
                  value={newDate}
                  onChange={e => setNewDate(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label htmlFor="new-with">WENT WITH</label>
                <input
                  id="new-with"
                  type="text"
                  placeholder="Who'd you go with?"
                  value={newWith}
                  onChange={e => setNewWith(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label htmlFor="new-notes">NOTES</label>
                <textarea
                  id="new-notes"
                  placeholder="Notes"
                  rows={3}
                  value={newNotes}
                  onChange={e => setNewNotes(e.target.value)}
                />
              </div>
              <div className="visit-form-actions">
                <button className="modal-save-btn" onClick={handleAdd}>SAVE VISIT</button>
                <button className="modal-cancel-btn" onClick={() => setIsAdding(false)}>CANCEL</button>
              </div>
            </div>
          ) : (
            <button className="add-visit-btn" onClick={() => setIsAdding(true)}>
              + LOG A VISIT
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
