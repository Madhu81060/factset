import React, { useState } from 'react';
import { Clock, Edit3, Play, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';

export default function ExamsPage() {
  const { exams, questions, results, updateExam, openQuestionsForExam, startExam } = useApp();
  const [editingExam, setEditingExam] = useState(null);
  const [form, setForm] = useState({ title: '', durationMins: 30, notes: '' });

  const openEdit = (exam) => {
    setEditingExam(exam);
    setForm({
      title: exam.title,
      durationMins: exam.durationMins,
      notes: exam.notes || '',
    });
  };

  const handleSaveExam = (e) => {
    e.preventDefault();
    if (!editingExam || !form.title.trim()) return;
    updateExam(editingExam.id, {
      title: form.title.trim(),
      durationMins: Math.max(1, Number(form.durationMins) || 30),
      notes: form.notes.trim(),
    });
    setEditingExam(null);
  };

  return (
    <div className="container page-enter">
      {/* Compact Header — 6 Exam Boxes appear immediately below */}
      <div className="page-head" style={{ marginBottom: 20 }}>
        <div>
          <h1 className="page-title">Choose Your Exam</h1>
          <p className="page-subtitle">
            Click <strong>+ Questions</strong> on any box to add questions, or <strong>Start Exam</strong> to begin.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-blue">6 Exams</span>
          <span className="badge badge-muted">{questions.length} Questions</span>
          {results.length > 0 && <span className="badge badge-muted">{results.length} Attempts</span>}
        </div>
      </div>

      {/* 6 Clean Exam Boxes Immediately Visible */}
      <div className="exams-grid">
        {exams.map((exam) => {
          const examQuestions = questions.filter((q) => q.examId === exam.id);

          return (
            <article key={exam.id} className="card card-hover exam-box-card">
              <div>
                <div className="exam-card-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="exam-number">{exam.number}</span>
                    <h2 className="exam-box-title">{exam.title}</h2>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    title={`Rename ${exam.title}`}
                    aria-label={`Rename ${exam.title}`}
                    onClick={() => openEdit(exam)}
                  >
                    <Edit3 size={15} />
                  </button>
                </div>

                {exam.notes && <p className="exam-desc">{exam.notes}</p>}

                <div className="exam-meta" style={{ marginTop: 14 }}>
                  <span className={`badge ${examQuestions.length > 0 ? 'badge-blue' : 'badge-muted'}`}>
                    {examQuestions.length} {examQuestions.length === 1 ? 'Question' : 'Questions'}
                  </span>
                  <span>
                    <Clock /> {exam.durationMins} mins
                  </span>
                </div>
              </div>

              <div className="exam-actions" style={{ marginTop: 18 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => openQuestionsForExam(exam.id)}
                >
                  <Plus size={15} /> Questions
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => startExam(exam.id)}
                >
                  <Play size={15} /> Start Exam
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Rename / Edit Exam Modal */}
      <Modal
        open={Boolean(editingExam)}
        title={editingExam ? `Edit ${editingExam.title}` : 'Edit Exam'}
        onClose={() => setEditingExam(null)}
      >
        <form onSubmit={handleSaveExam} style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          <div className="form-group">
            <label className="form-label" htmlFor="exam-title-input">
              Exam Name
            </label>
            <input
              id="exam-title-input"
              className="input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Maths Exam 1"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="exam-duration-input">
              Time Limit (Minutes)
            </label>
            <input
              id="exam-duration-input"
              type="number"
              min={1}
              max={300}
              className="input"
              value={form.durationMins}
              onChange={(e) => setForm({ ...form, durationMins: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="exam-notes-input">
              Short Note (Optional)
            </label>
            <input
              id="exam-notes-input"
              className="input"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Optional topic or subtitle"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-outline" onClick={() => setEditingExam(null)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
