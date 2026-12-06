import React from 'react';
import { Award, Calendar, FileQuestion, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { route, navigate, exams, questions, results } = useApp();

  const navItems = [
    { id: 'exams', label: '6 Exams', icon: Layers, count: exams.length },
    { id: 'questions', label: 'Questions', icon: FileQuestion, count: questions.length },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'results', label: 'Results', icon: Award, count: results.length },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand" onClick={() => navigate('exams')} role="button" tabIndex={0}>
          <span className="brand-mark">
            <Layers size={20} />
          </span>
          <div>
            <span className="brand-name">Exam Portal</span>
            <span className="brand-tag">6 Exams Workspace</span>
          </div>
        </div>

        <nav className="primary-nav" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = route === item.id || (item.id === 'exams' && route === 'runner');
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-btn${isActive ? ' active' : ''}`}
                onClick={() => navigate(item.id)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
                {typeof item.count === 'number' && <span className="nav-count">{item.count}</span>}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
