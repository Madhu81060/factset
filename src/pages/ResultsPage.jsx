import React from 'react';
import { Award, CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ResultsPage() {
  const { results, selectedResultId, setSelectedResultId, startExam, navigate } = useApp();

  if (results.length === 0) {
    return (
      <div className="container page-enter">
        <div className="page-head">
          <div>
            <span className="badge badge-blue">Real Attempts Only</span>
            <h1 className="page-title" style={{ marginTop: 10 }}>
              Exam Results
            </h1>
          </div>
        </div>

        <div className="empty-state">
          <span className="stat-icon" style={{ marginInline: 'auto' }}>
            <Award size={22} />
          </span>
          <h3>No exams completed yet</h3>
          <p>
            Complete any of your 6 exams to view your real score and full answer review with explanations here.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 18 }}
            onClick={() => navigate('exams')}
          >
            Go to 6 Exams
          </button>
        </div>
      </div>
    );
  }

  const active = results.find((r) => r.id === selectedResultId) || results[0];

  return (
    <div className="container page-enter">
      <div className="page-head">
        <div>
          <span className="badge badge-blue">Attempt Summary</span>
          <h1 className="page-title" style={{ marginTop: 10 }}>
            Exam Results
          </h1>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => startExam(active.examId)}>
          <RotateCcw size={16} /> Retake {active.examTitle}
        </button>
      </div>

      {/* Attempt Selector */}
      <div className="pill-bar" style={{ marginBottom: 22 }}>
        {results.map((r) => (
          <button
            key={r.id}
            type="button"
            className={`pill-btn${r.id === active.id ? ' active' : ''}`}
            onClick={() => setSelectedResultId(r.id)}
          >
            {r.examTitle} — {r.scorePct}%
          </button>
        ))}
      </div>

      {/* Score Summary Card */}
      <div className="stats-strip">
        <div className="stat-box">
          <div>
            <div className="stat-value">{active.scorePct}%</div>
            <div className="stat-label">{active.examTitle} Score</div>
          </div>
          <span className="stat-icon">
            <Award size={20} />
          </span>
        </div>

        <div className="stat-box">
          <div>
            <div className="stat-value">
              {active.correct} / {active.total}
            </div>
            <div className="stat-label">Correct Answers</div>
          </div>
          <span className="stat-icon">
            <CheckCircle2 size={20} />
          </span>
        </div>

        <div className="stat-box">
          <div>
            <div className="stat-value">{active.timeTaken}</div>
            <div className="stat-label">Submitted {active.submittedAt}</div>
          </div>
          <span className="stat-icon">
            <Clock size={20} />
          </span>
        </div>
      </div>

      {/* Question Review */}
      <div className="card">
        <h2 style={{ fontSize: '1.12rem', fontWeight: 800, marginBottom: 16 }}>
          Answer Review &amp; Explanations
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {active.details.map((item, idx) => {
            const isCorrect = item.selectedIndex === item.correctIndex;
            return (
              <div
                key={item.questionId + idx}
                style={{
                  padding: 16,
                  borderRadius: 12,
                  background: isCorrect ? 'var(--correct-bg)' : '#FFF7F7',
                  border: `1px solid ${isCorrect ? 'var(--correct-border)' : 'var(--wrong-border)'}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                  <strong>
                    {idx + 1}. {item.prompt}
                  </strong>
                  <span className={`badge ${isCorrect ? 'badge-correct' : 'badge-wrong'}`}>
                    {isCorrect ? (
                      <>
                        <CheckCircle2 size={13} /> Correct
                      </>
                    ) : (
                      <>
                        <XCircle size={13} /> Wrong
                      </>
                    )}
                  </span>
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 8 }}>
                  Your answer:{' '}
                  <strong>
                    {item.selectedIndex >= 0 ? item.options[item.selectedIndex] : 'Not answered'}
                  </strong>
                  {!isCorrect && (
                    <>
                      {' '}
                      • Correct answer:{' '}
                      <strong style={{ color: 'var(--correct-text)' }}>
                        {item.options[item.correctIndex]}
                      </strong>
                    </>
                  )}
                </div>
                {item.explanation && (
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                    <strong style={{ color: 'var(--blue-primary)' }}>Explanation:</strong> {item.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
