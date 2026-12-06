import React, { useState } from 'react';
import { Calendar, Clock, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SchedulePage() {
  const { exams, updateExam } = useApp();
  const [drafts, setDrafts] = useState(() =>
    Object.fromEntries(
      exams.map((ex) => [
        ex.id,
        { scheduledDate: ex.scheduledDate || '', scheduledTime: ex.scheduledTime || '' },
      ])
    )
  );

  const handleField = (examId, field, value) => {
    setDrafts((prev) => ({
      ...prev,
      [examId]: { ...(prev[examId] || {}), [field]: value },
    }));
  };

  const handleSave = (examId) => {
    const entry = drafts[examId] || { scheduledDate: '', scheduledTime: '' };
    updateExam(examId, entry);
  };

  return (
    <div className="container page-enter">
      <div className="page-head">
        <div>
          <span className="badge badge-blue">6 Exams Timetable</span>
          <h1 className="page-title" style={{ marginTop: 10 }}>
            Exam Schedule
          </h1>
          <p className="page-subtitle">
            Set real dates and times for your 6 exams whenever you are ready.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {exams.map((exam) => {
          const draft = drafts[exam.id] || { scheduledDate: '', scheduledTime: '' };
          return (
            <div
              key={exam.id}
              className="card"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 200 }}>
                <span className="exam-number">{exam.number}</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.02rem' }}>{exam.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', gap: 10 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={13} /> {exam.durationMins} mins
                    </span>
                    {exam.scheduledDate && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--blue-light)' }}>
                        <Calendar size={13} /> {exam.scheduledDate} {exam.scheduledTime}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                <input
                  type="date"
                  className="input"
                  style={{ width: 170 }}
                  aria-label={`${exam.title} date`}
                  value={draft.scheduledDate}
                  onChange={(e) => handleField(exam.id, 'scheduledDate', e.target.value)}
                />
                <input
                  type="time"
                  className="input"
                  style={{ width: 140 }}
                  aria-label={`${exam.title} time`}
                  value={draft.scheduledTime}
                  onChange={(e) => handleField(exam.id, 'scheduledTime', e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleSave(exam.id)}
                >
                  <Save size={14} /> Save
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
