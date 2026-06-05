import { useState } from 'react';
import ProgressBar from './ProgressBar';

export default function Header({ visitedCount, isVictoria, shareUrl, onStartOwn }) {
  const [showToast, setShowToast] = useState(false);

  function handleShare() {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }).catch(() => {
      // fallback for older browsers
      const ta = document.createElement('textarea');
      ta.value = shareUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    });
  }

  return (
    <>
      <header className="bp-header">
        <div className="header-logo">BALLPARK PASSPORT</div>

        <div className="header-center">
          <ProgressBar visited={visitedCount} total={30} />
        </div>

        <div className="header-right">
          <button className="btn btn-secondary" onClick={handleShare}>
            Share
          </button>
          {isVictoria && (
            <button className="btn btn-primary" onClick={onStartOwn}>
              Start your own →
            </button>
          )}
        </div>
      </header>

      {showToast && <div className="toast">LINK COPIED!</div>}
    </>
  );
}
