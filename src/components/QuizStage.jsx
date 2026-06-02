export default function QuizStage({
  questions, current, setCurrent, answers, onSelectAnswer, onSubmit,
}) {
  const q = questions[current];
  const allAnswered = questions.length > 0 && questions.every((_, i) => answers[i] !== undefined);

  return (
    <>
      <div className="quiz-header">
        <span className="quiz-progress-text">
          Question {current + 1} of {questions.length}
        </span>
        <span className="quiz-score-badge">
          {Object.keys(answers).length}/{questions.length} answered
        </span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="question-card">
        <div className="question-num">Question {current + 1}</div>
        <div className="question-text">{q.question}</div>
        <div className="options-list">
          {q.options.map((opt, oi) => (
            <div
              key={oi}
              className={`option-item${answers[current] === oi ? " selected" : ""}`}
              onClick={() => onSelectAnswer(current, oi)}
            >
              <div className="radio-circle">
                <div className="radio-dot" />
              </div>
              <span className="option-label">{opt}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="quiz-nav">
        <button
          className="nav-btn secondary"
          disabled={current === 0}
          onClick={() => setCurrent((c) => c - 1)}
        >
          ← Prev
        </button>
        {current < questions.length - 1 && (
          <button className="nav-btn primary" onClick={() => setCurrent((c) => c + 1)}>
            Next →
          </button>
        )}
      </div>

      {allAnswered ? (
        <button className="submit-btn" onClick={onSubmit}>
          Submit Exam &amp; Get Results →
        </button>
      ) : (
        <p className="hint-text" style={{ marginTop: 16 }}>Answer all questions to submit</p>
      )}
    </>
  );
}
