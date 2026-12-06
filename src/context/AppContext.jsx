import React, { createContext, useContext, useEffect, useState } from 'react';
import { EXAM_1_QUESTIONS } from '../data/exam1Questions';
import { EXAM_2_QUESTIONS } from '../data/exam2Questions';
import { EXAM_3_QUESTIONS } from '../data/exam3Questions';
import { EXAM_4_QUESTIONS } from '../data/exam4Questions';
import { EXAM_5_QUESTIONS } from '../data/exam5Questions';
import { EXAM_6_QUESTIONS } from '../data/exam6Questions';

const STORAGE_KEY = 'exam_portal_factset_data';
const DATASET_VERSION = 6; // Increment whenever new built-in exam sets are added

const BUILTIN_QUESTIONS = [
  ...EXAM_1_QUESTIONS,
  ...EXAM_2_QUESTIONS,
  ...EXAM_3_QUESTIONS,
  ...EXAM_4_QUESTIONS,
  ...EXAM_5_QUESTIONS,
  ...EXAM_6_QUESTIONS,
];

const DEFAULT_SIX_EXAMS = [
  {
    id: 'exam-1',
    number: 1,
    title: 'Exam 1 — FactSet 1',
    durationMins: 45,
    scheduledDate: '',
    scheduledTime: '',
    notes: 'FactSet Research Analyst Hiring Test — Set 1 (36 Questions)',
  },
  {
    id: 'exam-2',
    number: 2,
    title: 'Exam 2 — FactSet 2',
    durationMins: 60,
    scheduledDate: '',
    scheduledTime: '',
    notes: 'FactSet Assessment — Set 2 (52 Questions)',
  },
  {
    id: 'exam-3',
    number: 3,
    title: 'Exam 3 — FactSet 3',
    durationMins: 35,
    scheduledDate: '',
    scheduledTime: '',
    notes: 'FactSet Research Analyst Hiring Test — Set 3 (24 Questions)',
  },
  {
    id: 'exam-4',
    number: 4,
    title: 'Exam 4 — FactSet 4 (M&A / PE-VC)',
    durationMins: 60,
    scheduledDate: '',
    scheduledTime: '',
    notes: 'FactSet PE/VC, M&A & Shark Hiring Test — Set 4 (41 Questions)',
  },
  {
    id: 'exam-5',
    number: 5,
    title: 'Exam 5 — FactSet 5 (FY24 Paper 2)',
    durationMins: 60,
    scheduledDate: '',
    scheduledTime: '',
    notes: 'FactSet FY24 Research Analyst Paper Set 2 (41 Questions)',
  },
  {
    id: 'exam-6',
    number: 6,
    title: 'Exam 6 — FactSet 6 (FY24 Full Set)',
    durationMins: 60,
    scheduledDate: '',
    scheduledTime: '',
    notes: 'FactSet FY24 Research Analyst Paper Set 2 — Full Set (59 Questions)',
  },
];

const AppContext = createContext(null);

function mergeWithBuiltins(saved) {
  if (!saved) {
    return {
      exams: DEFAULT_SIX_EXAMS,
      questions: BUILTIN_QUESTIONS,
      results: [],
      deletedBuiltinIds: [],
    };
  }

  const deletedSet = new Set(saved.deletedBuiltinIds || []);
  const savedExams = Array.isArray(saved.exams) ? saved.exams : DEFAULT_SIX_EXAMS;
  const exams = DEFAULT_SIX_EXAMS.map((defEx) => {
    const existing = savedExams.find((e) => e.id === defEx.id);
    if (!existing) return defEx;
    // Upgrade placeholder exam title/notes if a new built-in set was loaded
    const isPlaceholder = existing.title === `Exam ${defEx.number}` && !existing.notes;
    return isPlaceholder ? { ...existing, title: defEx.title, durationMins: defEx.durationMins, notes: defEx.notes } : existing;
  });

  const savedQuestions = Array.isArray(saved.questions) ? saved.questions : [];
  const existingIds = new Set(savedQuestions.map((q) => q.id));
  const missingBuiltins = BUILTIN_QUESTIONS.filter(
    (q) => !existingIds.has(q.id) && !deletedSet.has(q.id)
  );

  return {
    exams,
    questions: [...savedQuestions, ...missingBuiltins],
    results: Array.isArray(saved.results) ? saved.results : [],
    deletedBuiltinIds: Array.from(deletedSet),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return mergeWithBuiltins(raw ? JSON.parse(raw) : null);
  } catch {
    return mergeWithBuiltins(null);
  }
}

export function AppProvider({ children }) {
  const initial = loadState();

  const [route, setRoute] = useState('exams');
  const [exams, setExams] = useState(initial.exams);
  const [questions, setQuestions] = useState(initial.questions);
  const [results, setResults] = useState(initial.results);
  const [deletedBuiltinIds, setDeletedBuiltinIds] = useState(initial.deletedBuiltinIds);
  const [activeExamId, setActiveExamId] = useState(null);
  const [questionFilterExamId, setQuestionFilterExamId] = useState('exam-1');
  const [selectedResultId, setSelectedResultId] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Sync any newly added built-in exam sets even across Vite HMR reloads
  useEffect(() => {
    setExams((prev) =>
      DEFAULT_SIX_EXAMS.map((defEx) => {
        const existing = prev.find((e) => e.id === defEx.id);
        if (!existing) return defEx;
        const isPlaceholder = existing.title === `Exam ${defEx.number}` && !existing.notes;
        return isPlaceholder
          ? { ...existing, title: defEx.title, durationMins: defEx.durationMins, notes: defEx.notes }
          : existing;
      })
    );

    setQuestions((prev) => {
      const deletedSet = new Set(deletedBuiltinIds);
      const existingIds = new Set(prev.map((q) => q.id));
      const missing = BUILTIN_QUESTIONS.filter(
        (q) => !existingIds.has(q.id) && !deletedSet.has(q.id)
      );
      return missing.length > 0 ? [...prev, ...missing] : prev;
    });
  }, [DATASET_VERSION]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ datasetVersion: DATASET_VERSION, exams, questions, results, deletedBuiltinIds })
      );
    } catch {
      // Ignore storage errors
    }
  }, [exams, questions, results, deletedBuiltinIds]);

  const addToast = (message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const navigate = (nextRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateExam = (examId, patch) => {
    setExams((prev) => prev.map((ex) => (ex.id === examId ? { ...ex, ...patch } : ex)));
    addToast('Exam details saved.');
  };

  const openQuestionsForExam = (examId) => {
    setQuestionFilterExamId(examId);
    navigate('questions');
  };

  const startExam = (examId) => {
    const examQs = questions.filter((q) => q.examId === examId);
    if (examQs.length === 0) {
      addToast('Add at least 1 real question to this exam first.');
      setQuestionFilterExamId(examId);
      navigate('questions');
      return;
    }
    setActiveExamId(examId);
    navigate('runner');
  };

  const saveQuestion = (qObj) => {
    setQuestions((prev) => {
      const exists = prev.some((q) => q.id === qObj.id);
      return exists ? prev.map((q) => (q.id === qObj.id ? qObj : q)) : [...prev, qObj];
    });
  };

  const deleteQuestion = (id) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    if (BUILTIN_QUESTIONS.some((q) => q.id === id)) {
      setDeletedBuiltinIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
    addToast('Question deleted.');
  };

  const submitExam = ({ exam, answers, timeTaken }) => {
    const examQs = questions.filter((q) => q.examId === exam.id);
    let correct = 0;
    const details = examQs.map((q) => {
      const selectedIndex = answers[q.id] ?? -1;
      if (selectedIndex === q.correctIndex) correct += 1;
      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        selectedIndex,
        correctIndex: q.correctIndex,
        explanation: q.explanation || '',
      };
    });

    const total = examQs.length || 1;
    const scorePct = Math.round((correct / total) * 100);
    const record = {
      id: `res-${Date.now()}`,
      examId: exam.id,
      examTitle: exam.title,
      submittedAt: new Date().toLocaleString(),
      correct,
      total,
      scorePct,
      timeTaken,
      details,
    };

    setResults((prev) => [record, ...prev]);
    setSelectedResultId(record.id);
    setActiveExamId(null);
    addToast(`${exam.title} submitted — Score: ${correct}/${total} (${scorePct}%)`);
    navigate('results');
  };

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        exams,
        questions,
        results,
        activeExamId,
        setActiveExamId,
        questionFilterExamId,
        setQuestionFilterExamId,
        selectedResultId,
        setSelectedResultId,
        toasts,
        addToast,
        updateExam,
        openQuestionsForExam,
        startExam,
        saveQuestion,
        deleteQuestion,
        submitExam,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
