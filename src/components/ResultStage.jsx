import ScoreRing from "./ScoreRing.jsx";

export default function ResultStage({ feedback, onRestart }) {
  const score = feedback.filter((f) => f.isCorrect).length;
  const pct = feedback.length ? Math.round((score / feedback.length) * 100) : 0;
  const ringColor =
    pct >= 80 ? "var(--success)" : pct >= 50 ? "var(--warning)" : "var(--error)";
  const grade =
    pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : pct >= 50 ? "D" : "F";
  const gradeMsg =
    pct >= 80 ? "Excellent Work! 🎉" : pct >= 60 ? "Good Effort! 📚" : "Keep Studying! 💪";

  return (
    <>
      <div className="result-hero">
        <ScoreRing pct={pct} color={ringColor} />
        <div className="result-title">{gradeMsg}</div>
        <div className="result-sub">
          Grade: {grade} &nbsp;·&nbsp; {score} out of {feedback.length} correct
        </div>
        <div className="stats-row">
          <div className="stat-box">
            <div className="stat-val green">{score}</div>
            <div className="stat-lbl">Correct</div>
          </div>
          <div className="stat-box">
            <div className="stat-val red">{feedback.length - score}</div>
            <div className="stat-lbl">Wrong</div>
          </div>
          <div className="stat-box">
            <div className="stat-val accent">{pct}%</div>
            <div className="stat-lbl">Score</div>
          </div>
          <div className="stat-box">
            <div className="stat-val" style={{ color: ringColor }}>{grade}</div>
            <div className="stat-lbl">Grade</div>
          </div>
        </div>
      </div>

      <div className="review-section">
        <h3>Answer Review</h3>
        {feedback.map((f, i) => (
          <div key={i} className={`review-card ${f.isCorrect ? "correct-card" : "incorrect-card"}`}>
            <div className="review-q">
              <span className="q-status">{f.isCorrect ? "✅" : "❌"}</span>
              <span>{i + 1}. {f.question}</span>
            </div>
            <div className="answer-row">
              <div>
                <span>Your answer: </span>
                <span className={f.isCorrect ? "correct-ans" : "wrong-ans"}>{f.yourAnswer}</span>
              </div>
              {!f.isCorrect && (
                <div>
                  <span>Correct answer: </span>
                  <span className="correct-ans">{f.correctAnswer}</span>
                </div>
              )}
            </div>
            {f.explanation && (
              <div className="explanation-box">💡 {f.explanation}</div>
            )}
          </div>
        ))}
      </div>

      <button className="restart-btn" onClick={onRestart}>
        ↩ Try Another File
      </button>
    </>
  );
}
