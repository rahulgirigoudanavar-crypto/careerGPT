import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function Header({ activeView }) {
  const user = api.getUser();
  const [isBackendOnline, setIsBackendOnline] = useState(true);

  useEffect(() => {
    // Check if backend is running
    const checkBackend = async () => {
      try {
        await api.get('/');
        setIsBackendOnline(true);
      } catch {
        setIsBackendOnline(false);
      }
    };
    checkBackend();
    const interval = setInterval(checkBackend, 30000); // check health every 30s
    return () => clearInterval(interval);
  }, []);

  const getTitle = () => {
    switch (activeView) {
      case 'dashboard': return 'Dashboard Overview';
      case 'chat': return 'AI Career Consultant';
      case 'resume': return 'Resume Analyzer & ATS Optimizer';
      case 'jobs': return 'Tailored Job Matchmaker';
      case 'interviews': return 'AI Mock & Coding Interviews';
      default: return 'Career Assistant';
    }
  };

  const getGreeting = () => {
    const hours = new Date().getHours();
    let greet = 'Good morning';
    if (hours >= 12 && hours < 17) greet = 'Good afternoon';
    else if (hours >= 17) greet = 'Good evening';
    
    return `${greet}, ${user?.fullName?.split(' ')[0] || 'User'}`;
  };

  return (
    <header className="h-20 bg-slate-950/20 border-b border-slate-800/60 px-8 flex items-center justify-between backdrop-blur-md sticky top-0 z-40">
      <div>
        <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{getGreeting()}</span>
        <h1 className="text-2xl font-bold text-slate-100">{getTitle()}</h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Backend Connection Status */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800 text-xs">
          <span className={`w-2.5 h-2.5 rounded-full ${isBackendOnline ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500 animate-bounce'}`} />
          <span className="text-slate-400 font-medium">
            {isBackendOnline ? 'API Connected (Port 8085)' : 'Backend Disconnected'}
          </span>
        </div>

        {/* User Mini Card */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <h4 className="text-sm font-semibold text-slate-200">{user?.fullName || 'User'}</h4>
            <span className="text-[11px] text-slate-500 font-medium">Professional Account</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-violet-600/10">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
}
