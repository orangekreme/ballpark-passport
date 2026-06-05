import { useNavigate } from 'react-router-dom';

export default function SplashPage() {
  const navigate = useNavigate();

  return (
    <div className="splash-page">
      <div className="splash-pixel-grid" aria-hidden="true" />
      <div className="splash-inner">
        <p className="splash-eyebrow">⚾ MLB</p>
        <h1 className="splash-title">BALLPARK<br />PASSPORT</h1>
        <div className="splash-rule" />
        <p className="splash-tagline">Track all 30 ballparks. No signup.</p>

        <button
          className="btn btn-primary btn-pixel"
          onClick={() => navigate('/tracker')}
        >
          ▶ START TRACKING
        </button>

        <button
          className="btn-ghost"
          onClick={() => navigate('/victoria')}
        >
          see victoria's tracker →
        </button>
      </div>
    </div>
  );
}
