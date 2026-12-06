import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export default function ExamRunnerPage() {
  const { exams, questions, activeExamId, setActiveExamId, navigate, submitExam } = useApp();

  const exam = useMemo(() => exams.find((e) => e.id === activeExamId) || null, [exams, activeExamId]);
  const examQuestions = useMemo(
    () => (exam ? questions.filter((q) => q.examId === exam.id) : []),
    [exam, questions]
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState((exam?.durationMins || 30) * 60);
  const [startedAt] = useState(() => Date.now());

  useEffect(() => {
    if (!exam) return;
    setCurrentIdx(0);
    setAnswers({});
    setSecondsLeft((exam.durationMins || 30) * 60);
  }, [exam?.id]);

  useEffect(() => {
    if (!exam) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [exam?.id]);

  if (!exam || examQuestions.length === 0) {
    return (
      <div className="container page-enter">
        <div className="empty-state">
          <h3>No questions in this exam yet</h3>
          <p>Add real questions to this exam before starting.</p>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 18 }}
            onClick={() => navigate('exams')}
          >
            Back to 6 Exams
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = examQuestions[currentIdx];
  const selectedIdx = answers[currentQuestion.id];
  const hasAnswered = selectedIdx !== undefined;
  const isCorrectSelection = hasAnswered && selectedIdx === currentQuestion.correctIndex;

  const answeredCount = Object.keys(answers).length;
  const liveCorrectCount = examQuestions.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const progressPct = Math.round(((currentIdx + 1) / examQuestions.length) * 100);
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleSelectOption = (idx) => {
    // Lock once answered on this question so instant answer + explanation is immediate and clear
    if (hasAnswered) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
  };

  const handleFinish = () => {
    const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const em = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const es = String(elapsed % 60).padStart(2, '0');
    submitExam({ exam, answers, timeTaken: `${em}m ${es}s` });
  };

  return (
    <div className="container page-enter">
      {/* Top Bar */}
      <div className="runner-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              setActiveExamId(null);
              navigate('exams');
            }}
          >
            <ArrowLeft size={15} /> Back to 6 Exams
          </button>
          <div>
            <div style={{ fontWeight: 800, color: 'var(--text-main)' }}>{exam.title}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Question {currentIdx + 1} of {examQuestions.length} • Live Score: {liveCorrectCount}/{answeredCount}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="timer-badge">
            <Clock size={15} />
            <span>
              {mins}:{secs}
            </span>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={handleFinish}>
            <CheckCircle2 size={15} /> Finish &amp; Summary
          </button>
        </div>
      </div>

      <div className="runner-grid">
        {/* Main Question Card */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <span className="badge badge-blue">
              Question {currentIdx + 1} of {examQuestions.length}
            </span>
            {hasAnswered && (
              <span className={`badge ${isCorrectSelection ? 'badge-correct' : 'badge-wrong'}`}>
                {isCorrectSelection ? (
                  <>
                    <CheckCircle2 size={14} /> Correct Answer
                  </>
                ) : (
                  <>
                    <XCircle size={14} /> Incorrect
                  </>
                )}
              </span>
            )}
          </div>

          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          {currentQuestion.passage && (
            <div className="q-passage-box">{currentQuestion.passage}</div>
          )}

          <h1 style={{ fontSize: '1.22rem', fontWeight: 700, lineHeight: 1.45, whiteSpace: 'pre-line' }}>
            {currentQuestion.prompt}
          </h1>

          {/* Optional Tabular Data for the Question */}
          {currentQuestion.table && (
            <div className="q-table-wrap">
              <table className="q-table">
                <thead>
                  <tr>
                    {currentQuestion.table.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentQuestion.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Options with Immediate Answer Highlight */}
          <div className="options-stack" role="radiogroup" aria-label="Answer options">
            {currentQuestion.options.map((opt, idx) => {
              let stateClass = '';
              let statusIcon = null;

              if (hasAnswered) {
                if (idx === currentQuestion.correctIndex) {
                  stateClass = ' opt-correct';
                  statusIcon = <CheckCircle2 size={18} />;
                } else if (idx === selectedIdx) {
                  stateClass = ' opt-wrong';
                  statusIcon = <XCircle size={18} />;
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={selectedIdx === idx}
                  disabled={hasAnswered}
                  className={`option-btn${stateClass}`}
                  onClick={() => handleSelectOption(idx)}
                >
                  <span className="option-left">
                    <span className="option-letter">{LETTERS[idx]}</span>
                    <span>{opt}</span>
                  </span>
                  {statusIcon}
                </button>
              );
            })}
          </div>

          {/* Instant Answer + Explanation Box in Red (Appears immediately on option click!) */}
          {hasAnswered && (
            <div className="explanation-box">
              <div className="explanation-title">
                {isCorrectSelection ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                <span>{isCorrectSelection ? 'Correct!' : 'Wrong Answer — Remember This:'}</span>
              </div>

              <div className="explanation-answer">
                Answer: {LETTERS[currentQuestion.correctIndex]}.{' '}
                {currentQuestion.options[currentQuestion.correctIndex]}
              </div>

              <div className="explanation-text">
                <strong>
                  <BookOpen size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
                  Explanation:
                </strong>{' '}
                {currentQuestion.explanation ||
                  `Option ${LETTERS[currentQuestion.correctIndex]} (${currentQuestion.options[currentQuestion.correctIndex]}) is the correct answer.`}
              </div>
            </div>
          )}

          {/* Previous / Next Controls */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 24,
              paddingTop: 18,
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <button
              type="button"
              className="btn btn-outline"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft size={16} /> Previous
            </button>

            {currentIdx < examQuestions.length - 1 ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
              >
                Next Question <ArrowRight size={16} />
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={handleFinish}>
                Finish Exam <CheckCircle2 size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Question Navigator */}
        <aside className="card">
          <h2 style={{ fontSize: '1rem', fontWeight: 800 }}>Question Navigator</h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Answered: {answeredCount}/{examQuestions.length} • Correct: {liveCorrectCount}
          </p>
          <div className="q-nav-grid">
            {examQuestions.map((q, idx) => {
              const ans = answers[q.id];
              let navClass = '';
              if (idx === currentIdx) navClass = ' current';
              else if (ans !== undefined) {
                navClass = ans === q.correctIndex ? ' nav-correct' : ' nav-wrong';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`q-nav-pill${navClass}`}
                  onClick={() => setCurrentIdx(idx)}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div
            style={{
              marginTop: 16,
              paddingTop: 12,
              borderTop: '1px solid var(--border-subtle)',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span>Blue = Current Question</span>
            <span style={{ color: 'var(--correct-text)' }}>Green = Correct</span>
            <span style={{ color: 'var(--wrong-text)' }}>Red = Wrong</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
