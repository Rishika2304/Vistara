import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { getStoredUser, clearSessionAuth } from './services/apiClient.js';
import { MOCK_USER } from './services/mockData.js';
import { ENV } from './config/env.js';
import Sidebar from './components/layout/Sidebar.jsx';
import TopBar from './components/layout/TopBar.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import MatchRankPage from './pages/MatchRankPage.jsx';
import InterviewPage from './pages/InterviewPage.jsx';

const TITLES = {
  '/dashboard': 'Progress Dashboard',
  '/match': 'Resume Match & Placement Drive Ranking',
  '/interview': 'Mock Interview & Rubric Feedback',
};

const TEAM = [
  'Divya Mani Tiwari',
  'Nupur Agarwal',
  'Krishna Chandra Srivastava',
  'Madhav Dixit',
  'Rishika Raghuvanshi',
];

function Footer() {
  return (
    <footer className="border-t border-rule bg-white">
      <div className="px-6 py-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className="text-xs font-medium text-ink">
            Vistara <span className="mx-1.5 text-ink-faint">·</span>
            <span className="font-normal text-ink-soft">AI Career Prep Assistant</span>
          </p>
          <p className="text-[11px] text-ink-faint">
            GLA University · Dept. of Computer Science &amp; Engineering · Batch 2023–2027
          </p>
        </div>

        <p className="mt-2 text-[11px] text-ink-soft">
          Team: {TEAM.join(' · ')}
        </p>
        <p className="mt-0.5 text-[11px] text-ink-soft">
          Supervisor: Mr. Ajay Ashok Dabade
        </p>

        <p className="mt-3 max-w-3xl border-t border-rule pt-3 text-[10px] leading-relaxed text-ink-faint">
          Scores and rubrics are preparation guidance and are not official hiring decisions.
          Resume files are deleted after parsing; parsed content is used only to compute
          this session's analysis.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const location = useLocation();
  const [user, setUser] = useState(() => getStoredUser() || (ENV.USE_MOCK ? MOCK_USER : null));

  useEffect(() => {
    const onUnauth = () => setUser(null);
    window.addEventListener('vistara:unauthorized', onUnauth);
    return () => window.removeEventListener('vistara:unauthorized', onUnauth);
  }, []);

  const handleLogout = () => {
    clearSessionAuth();
    setUser(null);
  };

  if (!user) {
    return <LoginPage onLoginSuccess={setUser} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper md:flex-row">
      <Sidebar user={user} />
      <div className="flex min-h-screen flex-1 flex-col">
        <TopBar title={TITLES[location.pathname] || 'Vistara Workspace'} onLogout={handleLogout} />
        <main className="flex-1 px-6 py-6">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/match" element={<MatchRankPage />} />
            <Route path="/interview" element={<InterviewPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}