export default function ProgressBar({ visited, total = 30 }) {
  const pct = Math.min((visited / total) * 100, 100);

  return (
    <div className="progress-bar-wrap">
      <div className="progress-track">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress-label">{visited} / {total}</span>
    </div>
  );
}
