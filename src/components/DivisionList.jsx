import { useState } from 'react';
import { PARKS, DIVISIONS, DIVISION_COLORS, getParksByDivision } from '../data/parks';
import ParkCard from './ParkCard';

/**
 * DivisionList
 * mobile=false (default) → desktop panel mode: just divisions, no visited column
 * mobile=true            → mobile mode: toggle tabs (All Parks / Visited)
 */
export default function DivisionList({ trackerState, onOpenPark, activeParkId, mobile = false }) {
  const parksByDiv = getParksByDivision();
  const [filter,    setFilter]    = useState('all');
  const [collapsed, setCollapsed] = useState(
    DIVISIONS.reduce((acc, d) => ({ ...acc, [d]: false }), {})
  );

  function isVisited(parkId) {
    return Array.isArray(trackerState[parkId]) && trackerState[parkId].length > 0;
  }

  const totalVisited = PARKS.filter(p => isVisited(p.id)).length;
  const visitedParks = PARKS.filter(p => isVisited(p.id));

  function toggleDiv(div) {
    setCollapsed(prev => ({ ...prev, [div]: !prev[div] }));
  }

  // ── Division groups (shared between both modes) ───────────
  function renderDivisions() {
    return DIVISIONS.map(division => {
      const parks        = parksByDiv[division] || [];
      const divColor     = DIVISION_COLORS[division] || '#30363d';
      const visitedInDiv = parks.filter(p => isVisited(p.id)).length;
      const isCollapsed  = collapsed[division];

      return (
        <div className="division-section" key={division}>
          <button
            className="division-header"
            style={{ '--division-color': divColor }}
            onClick={() => toggleDiv(division)}
          >
            <div className="division-header-left">
              <span className="division-name">{division}</span>
              <span className="division-badge">{visitedInDiv}/{parks.length}</span>
            </div>
            <span className={`chevron${isCollapsed ? '' : ' open'}`}>▾</span>
          </button>

          <div className={`park-grid-badge${isCollapsed ? ' collapsed' : ''}`}>
            {parks.map(park => (
              <ParkCard
                key={park.id}
                park={park}
                visitData={trackerState[park.id]}
                onOpen={onOpenPark}
                isActive={activeParkId === park.id}
              />
            ))}
          </div>
        </div>
      );
    });
  }

  // ── Mobile mode: toggle tabs ──────────────────────────────
  if (mobile) {
    return (
      <div className="division-list-mobile">
        <div className="filter-tabs">
          <button
            className={`filter-tab${filter === 'all' ? ' active' : ''}`}
            onClick={() => setFilter('all')}
          >
            ALL PARKS
          </button>
          <button
            className={`filter-tab${filter === 'visited' ? ' active' : ''}`}
            onClick={() => setFilter('visited')}
          >
            VISITED ({totalVisited})
          </button>
        </div>

        {filter === 'all' ? (
          <div className="division-list">
            {renderDivisions()}
          </div>
        ) : (
          visitedParks.length === 0 ? (
            <p className="empty-state">No parks visited yet. Get out there! ⚾</p>
          ) : (
            <div className="park-grid-badge mobile-visited-grid">
              {visitedParks.map(park => (
                <ParkCard
                  key={park.id}
                  park={park}
                  visitData={trackerState[park.id]}
                  onOpen={onOpenPark}
                  isActive={activeParkId === park.id}
                />
              ))}
            </div>
          )
        )}
      </div>
    );
  }

  // ── Desktop mode: tabs + division list or visited grid ───
  return (
    <div>
      <div className="filter-tabs">
        <button
          className={`filter-tab${filter === 'all' ? ' active' : ''}`}
          onClick={() => setFilter('all')}
        >
          ALL
        </button>
        <button
          className={`filter-tab${filter === 'visited' ? ' active' : ''}`}
          onClick={() => setFilter('visited')}
        >
          VISITED ({totalVisited})
        </button>
      </div>

      {filter === 'all' ? (
        <div className="division-list">
          {renderDivisions()}
        </div>
      ) : (
        visitedParks.length === 0 ? (
          <p className="empty-state">No parks yet. ⚾</p>
        ) : (
          <div className="park-grid-badge">
            {visitedParks.map(park => (
              <ParkCard
                key={park.id}
                park={park}
                visitData={trackerState[park.id]}
                onOpen={onOpenPark}
                isActive={activeParkId === park.id}
              />
            ))}
          </div>
        )
      )}
    </div>
  );
}
