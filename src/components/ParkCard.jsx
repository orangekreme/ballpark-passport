import { DIVISION_COLORS } from '../data/parks';

function formatStamp(d) {
  if (!d) return null;
  const dt = new Date(d + 'T00:00:00');
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  const yy = String(dt.getFullYear()).slice(-2);
  return `${mm}/${dd}/${yy}`;
}

export default function ParkCard({ park, visitData, onOpen, isActive }) {
  const divisionColor = DIVISION_COLORS[park.division] || '#30363d';
  const teamColor     = park.color || '#30363d';

  // visitData is now an array of visit objects (or undefined)
  const visits   = Array.isArray(visitData) ? visitData : [];
  const isVisited = visits.length > 0;

  // Earliest dated visit → stamp text
  const datedVisits = visits.filter(v => v.d).sort((a, b) => a.d.localeCompare(b.d));
  const stampText   = datedVisits.length > 0
    ? formatStamp(datedVisits[0].d)
    : isVisited ? '✓' : null;

  // Short team nickname (last word of team name, e.g. "Yankees", "Red Sox")
  const nickname = park.team.replace(/^(?:Los Angeles|New York|San Francisco|San Diego|Kansas City|St\. Louis|Tampa Bay|Chicago|Boston|Detroit|Seattle|Houston|Minnesota|Cleveland|Oakland|Baltimore|Philadelphia|Atlanta|Miami|Washington|Pittsburgh|Cincinnati|Milwaukee|Colorado|Arizona)\s+/i, '');
  // City only (before the comma)
  const cityShort = park.city.split(',')[0];

  return (
    <div
      className={`badge-card${isVisited ? ' visited' : ''}${isActive ? ' active' : ''}`}
      style={{ '--team-color': teamColor, '--division-color': divisionColor }}
      onClick={() => onOpen(park)}
      title={`${park.team} — ${park.park}`}
    >
      <div className="badge-circle">
        <img
          className="badge-logo"
          src={park.logo}
          alt={park.team}
          loading="lazy"
          onError={e => { e.currentTarget.style.opacity = '0.15'; }}
        />

        {/* Diagonal date stamp */}
        {isVisited && stampText && (
          <div className="badge-stamp" aria-hidden="true">
            <span className="badge-stamp-text">{stampText}</span>
          </div>
        )}

        {/* Multi-visit counter */}
        {visits.length > 1 && (
          <span className="badge-visit-count">×{visits.length}</span>
        )}
      </div>

      <div className="badge-label">
        <span className="badge-label-team">{nickname}</span>
        <span className="badge-label-city">{cityShort}</span>
      </div>
    </div>
  );
}
