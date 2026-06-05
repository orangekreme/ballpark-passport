import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PARKS } from '../data/parks';
import { VICTORIA_DATA } from '../data/victoria';
import { useTrackerState } from '../hooks/useTrackerState';
import Header from '../components/Header';
import USMap from '../components/USMap';
import DivisionList from '../components/DivisionList';
import ParkModal from '../components/ParkModal';

export default function VictoriaPage() {
  const navigate = useNavigate();
  const { state, addVisit, removeVisit, shareUrl, visitedCount } = useTrackerState(VICTORIA_DATA);

  const [selectedPark, setSelectedPark] = useState(null);

  // Lock body scroll — only the side panel should scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  function handleOpenPark(park)         { setSelectedPark(park); }
  function handleClose()                { setSelectedPark(null); }
  function handleAddVisit(id, data)     { addVisit(id, data); }
  function handleRemoveVisit(id, index) { removeVisit(id, index); }

  function handleStartOwn()             { navigate('/tracker'); }

  return (
    <>
      <Header
        visitedCount={visitedCount}
        isVictoria={true}
        shareUrl={shareUrl}
        onStartOwn={handleStartOwn}
      />

      {/* Desktop */}
      <div className="tracker-desktop">
        <div className="map-fullscreen">
          <USMap parks={PARKS} trackerState={state} onParkClick={handleOpenPark} />
        </div>
        <aside className="parks-overlay-panel">
          <DivisionList
            trackerState={state}
            onOpenPark={handleOpenPark}
            activeParkId={selectedPark?.id}
          />
        </aside>
      </div>

      {/* Mobile */}
      <div className="tracker-mobile">
        <DivisionList
          trackerState={state}
          onOpenPark={handleOpenPark}
          activeParkId={selectedPark?.id}
          mobile
        />
      </div>

      {selectedPark && (
        <ParkModal
          park={selectedPark}
          visitData={state[selectedPark.id] || []}
          onAddVisit={handleAddVisit}
          onRemoveVisit={handleRemoveVisit}
          onClose={handleClose}
        />
      )}
    </>
  );
}
