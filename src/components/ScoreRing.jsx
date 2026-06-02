export default function ScoreRing({ pct, color }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  return (
    <div className="score-ring">
      <svg viewBox="0 0 120 120" width="120" height="120">
        <circle className="ring-bg" cx="60" cy="60" r={r} />
        <circle
          className="ring-fill"
          cx="60" cy="60" r={r}
          stroke={color}
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="score-center">
        <span className="score-pct">{pct}%</span>
        <span className="score-label">Score</span>
      </div>
    </div>
  );
}
