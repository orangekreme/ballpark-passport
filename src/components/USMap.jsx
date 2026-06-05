import { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { DIVISION_COLORS } from '../data/parks';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

// SVG filter IDs for greyscale
const GREY_FILTER_ID = 'bp-grey';

export default function USMap({ parks, trackerState, onParkClick }) {
  const [tooltip, setTooltip] = useState(null);

  return (
    <div className="map-panel" style={{ position: 'relative', width: '100%', height: '100%' }}>
      <ComposableMap
        projection="geoAlbersUsa"
        projectionConfig={{ scale: 1100 }}
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          <filter id={GREY_FILTER_ID} colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.35" />
            </feComponentTransfer>
          </filter>
        </defs>

        {/* US states base */}
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map(geo => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                style={{
                  default: { fill: '#1a221a', stroke: '#2a3d2a', strokeWidth: 0.6, outline: 'none' },
                  hover:   { fill: '#1a221a', stroke: '#2a3d2a', strokeWidth: 0.6, outline: 'none' },
                  pressed: { fill: '#1a221a', stroke: '#2a3d2a', strokeWidth: 0.6, outline: 'none' },
                }}
              />
            ))
          }
        </Geographies>

        {/* Team logo markers */}
        {parks.map(park => {
          if (!park.lat || !park.lng) return null;

          const isVisited   = Array.isArray(trackerState[park.id]) && trackerState[park.id].length > 0;
          const divColor    = DIVISION_COLORS[park.division] || '#30363d';
          const logoSize    = 22;
          const ringRadius  = 15;

          return (
            <Marker
              key={park.id}
              coordinates={[park.lng, park.lat]}
              onClick={() => onParkClick(park)}
              onMouseEnter={e => setTooltip({ name: park.park, team: park.team, x: e.clientX, y: e.clientY })}
              onMouseLeave={() => setTooltip(null)}
              style={{ cursor: 'pointer' }}
            >
              <g>
                {/* Division-color ring */}
                <circle
                  r={ringRadius}
                  fill={isVisited ? `${park.color}33` : 'rgba(13,17,13,0.6)'}
                  stroke={divColor}
                  strokeWidth={isVisited ? 2 : 1.2}
                  opacity={isVisited ? 1 : 0.55}
                />

                {/* Team logo */}
                <image
                  href={park.logo}
                  x={-(logoSize / 2)}
                  y={-(logoSize / 2)}
                  width={logoSize}
                  height={logoSize}
                  filter={isVisited ? undefined : `url(#${GREY_FILTER_ID})`}
                  style={{ pointerEvents: 'none' }}
                />

                {/* Visited: small green dot indicator */}
                {isVisited && (
                  <circle
                    cx={ringRadius - 3}
                    cy={-(ringRadius - 3)}
                    r={3.5}
                    fill="#00e676"
                    stroke="#0d1117"
                    strokeWidth={1}
                  />
                )}
              </g>
            </Marker>
          );
        })}
      </ComposableMap>

      {/* Hover tooltip */}
      {tooltip && (
        <div
          style={{
            position: 'fixed',
            left: tooltip.x + 12,
            top: tooltip.y - 8,
            background: 'rgba(13,17,13,0.95)',
            border: '1px solid #2a3d2a',
            color: '#e8f5e8',
            padding: '4px 10px',
            fontSize: '0.7rem',
            fontFamily: "'Oswald', sans-serif",
            letterSpacing: '0.08em',
            pointerEvents: 'none',
            zIndex: 200,
            whiteSpace: 'nowrap',
          }}
        >
          {tooltip.name}
        </div>
      )}
    </div>
  );
}
