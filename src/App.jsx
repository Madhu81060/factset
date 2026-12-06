import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import ExamsPage from './pages/ExamsPage';
import ExamRunnerPage from './pages/ExamRunnerPage';
import QuestionsPage from './pages/QuestionsPage';
import SchedulePage from './pages/SchedulePage';
import ResultsPage from './pages/ResultsPage';

function ViewRouter() {
  const { route } = useApp();

  switch (route) {
    case 'runner':
      return <ExamRunnerPage />;
    case 'questions':
      return <QuestionsPage />;
    case 'schedule':
      return <SchedulePage />;
    case 'results':
      return <ResultsPage />;
    case 'exams':
    default:
      return <ExamsPage />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <Navbar />
      <main className="app-main">
        <ViewRouter />
      </main>
      <Footer />
      <ToastContainer />
    </AppProvider>
  );
}
