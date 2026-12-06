import React, { useState } from 'react';
import { Check, Edit3, FileQuestion, Play, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';

const EMPTY_FORM = {
  id: '',
  examId: 'exam-1',
  prompt: '',
  opt0: '',
  opt1: '',
  opt2: '',
  opt3: '',
  correctIndex: 0,
  explanation: '',
};

export default function QuestionsPage() {
  const {
    exams,
    questions,
    questionFilterExamId,
    setQuestionFilterExamId,
    saveQuestion,
    deleteQuestion,
    startExam,
    addToast,
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const selectedExam = exams.find((e) => e.id === questionFilterExamId) || exams[0];
  const examQuestions = questions.filter((q) => q.examId === selectedExam.id);

  const openAdd = () => {
    setForm({ ...EMPTY_FORM, examId: selectedExam.id });
    setModalOpen(true);
  };

  const openEdit = (q) => {
    setForm({
      id: q.id,
      examId: q.examId,
      prompt: q.prompt,
      opt0: q.options[0] || '',
      opt1: q.options[1] || '',
      opt2: q.options[2] || '',
      opt3: q.options[3] || '',
      correctIndex: q.correctIndex,
      explanation: q.explanation || '',
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.prompt.trim()) return;
    const isEdit = Boolean(form.id);
    const cleanOptions = [form.opt0.trim(), form.opt1.trim(), form.opt2.trim(), form.opt3.trim()].filter(Boolean);
    saveQuestion({
      id: form.id || `q-${Date.now()}`,
      examId: form.examId,
      prompt: form.prompt.trim(),
      options: cleanOptions,
      correctIndex: Math.min(Number(form.correctIndex), Math.max(0, cleanOptions.length - 1)),
      explanation: form.explanation.trim(),
    });
    addToast(isEdit ? 'Question updated.' : 'Question added.');
    setModalOpen(false);
  };

  return (
    <div className="container page-enter">
      <div className="page-head">
        <div>
          <span className="badge badge-blue">Question Bank</span>
          <h1 className="page-title" style={{ marginTop: 10 }}>
            Manage Questions
          </h1>
          <p className="page-subtitle">
            View, edit, or add real questions and explanations for each of your 6 exams.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={openAdd}>
            <Plus size={16} /> Add Question
          </button>
          {examQuestions.length > 0 && (
            <button type="button" className="btn btn-outline" onClick={() => startExam(selectedExam.id)}>
              <Play size={16} /> Start {selectedExam.title}
            </button>
          )}
        </div>
      </div>

      {/* Exam 1-6 Filter Tabs */}
      <div className="toolbar">
        <div className="pill-bar">
          {exams.map((exam) => {
            const count = questions.filter((q) => q.examId === exam.id).length;
            return (
              <button
                key={exam.id}
                type="button"
                className={`pill-btn${selectedExam.id === exam.id ? ' active' : ''}`}
                onClick={() => setQuestionFilterExamId(exam.id)}
              >
                {exam.title} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Questions List or Clean Empty State */}
      {examQuestions.length === 0 ? (
        <div className="empty-state">
          <span className="stat-icon" style={{ marginInline: 'auto' }}>
            <FileQuestion size={22} />
          </span>
          <h3>No questions added to {selectedExam.title} yet</h3>
          <p>
            Click &ldquo;Add Question&rdquo; to enter questions for {selectedExam.title}, or send me the next PDF!
          </p>
          <button type="button" className="btn btn-primary" style={{ marginTop: 18 }} onClick={openAdd}>
            <Plus size={16} /> Add First Question
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {examQuestions.map((q, idx) => (
            <article key={q.id} className="card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <span className="badge badge-blue">Question {idx + 1}</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => openEdit(q)}>
                    <Edit3 size={14} /> Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm"
                    onClick={() => deleteQuestion(q.id)}
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>

              {q.passage && <div className="q-passage-box">{q.passage}</div>}

              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: 12, whiteSpace: 'pre-line' }}>{q.prompt}</h2>

              {q.table && (
                <div className="q-table-wrap">
                  <table className="q-table">
                    <thead>
                      <tr>
                        {q.table.headers.map((h, i) => (
                          <th key={i}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {q.table.rows.map((row, rIdx) => (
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

              <div className="qbank-options">
                {q.options.map((opt, optIdx) => {
                  const isCorrect = optIdx === q.correctIndex;
                  return (
                    <div key={optIdx} className={`qbank-opt${isCorrect ? ' correct' : ''}`}>
                      <span>
                        <strong>{String.fromCharCode(65 + optIdx)}.</strong> {opt}
                      </span>
                      {isCorrect && <Check size={15} />}
                    </div>
                  );
                })}
              </div>

              {q.explanation && (
                <p style={{ marginTop: 12, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--blue-primary)' }}>Explanation:</strong> {q.explanation}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Add / Edit Question Modal */}
      <Modal
        open={modalOpen}
        title={form.id ? 'Edit Question' : `Add Question to ${selectedExam.title}`}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-group">
            <label className="form-label" htmlFor="q-exam-select">
              Exam
            </label>
            <select
              id="q-exam-select"
              className="select"
              value={form.examId}
              onChange={(e) => setForm({ ...form, examId: e.target.value })}
            >
              {exams.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.title}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="q-prompt-input">
              Question
            </label>
            <textarea
              id="q-prompt-input"
              className="textarea"
              placeholder="Enter your question..."
              value={form.prompt}
              onChange={(e) => setForm({ ...form, prompt: e.target.value })}
              required
            />
          </div>

          <div className="grid-2">
            {['opt0', 'opt1', 'opt2', 'opt3'].map((key, idx) => (
              <div className="form-group" key={key}>
                <label className="form-label" htmlFor={key}>
                  Option {String.fromCharCode(65 + idx)}
                </label>
                <input
                  id={key}
                  className="input"
                  placeholder={`Option ${String.fromCharCode(65 + idx)}${idx === 3 ? ' (Optional)' : ''}`}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  required={idx < 3}
                />
              </div>
            ))}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="q-correct-select">
              Correct Option
            </label>
            <select
              id="q-correct-select"
              className="select"
              value={form.correctIndex}
              onChange={(e) => setForm({ ...form, correctIndex: Number(e.target.value) })}
            >
              <option value={0}>Option A</option>
              <option value={1}>Option B</option>
              <option value={2}>Option C</option>
              <option value={3}>Option D</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="q-exp-input">
              Explanation
            </label>
            <textarea
              id="q-exp-input"
              className="textarea"
              placeholder="Explain why this answer is correct..."
              value={form.explanation}
              onChange={(e) => setForm({ ...form, explanation: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {form.id ? 'Save Question' : 'Add Question'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
