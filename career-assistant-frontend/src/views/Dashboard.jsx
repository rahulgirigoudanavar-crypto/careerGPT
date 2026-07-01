import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Dashboard({ setActiveView }) {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await api.get('/api/dashboard/progress');
        if (res.success) {
          setProgress(res.data);
        }
      } catch (err) {
        console.error('Error fetching dashboard progress:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, []);

  const stats = [
    {
      label: 'Resume ATS Score',
      value: '84%',
      desc: 'Target match: 85%+',
      color: 'from-violet-500 to-indigo-500',
      actionLabel: 'Optimize Resume',
      view: 'resume'
    },
    {
      label: 'Quizzes Taken',
      value: '12 / 15',
      desc: 'Success rate: 82%',
      color: 'from-cyan-500 to-teal-500',
      actionLabel: 'Take Quiz',
      view: 'learning'
    },
    {
      label: 'Mock Interviews',
      value: '4 sessions',
      desc: 'Avg. Feedbacks: Strong',
      color: 'from-pink-500 to-rose-500',
      actionLabel: 'Practice Mock',
      view: 'interviews'
    },
    {
      label: 'Matched Jobs',
      value: '18 matches',
      desc: '6 matches > 90% fit',
      color: 'from-amber-500 to-orange-500',
      actionLabel: 'View Matches',
      view: 'jobs'
    }
  ];

  return (
    <div className="space-y-8 animate-slide-up p-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-violet-600/20 via-indigo-600/10 to-transparent border border-violet-500/10 relative overflow-hidden glass-panel">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-violet-600/5 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-xs font-semibold text-violet-300 uppercase tracking-wider">
            AI Assistant Active
          </span>
          <h2 className="text-3xl font-extrabold text-white">Unlock Your Full Professional Potential</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Welcome to your career command center. From here, you can generate customized roadmap schedules, run complete code evaluations, test your company-wise knowledge, or consult the conversational AI assistant.
          </p>
          <button 
            onClick={() => setActiveView('chat')}
            className="btn-primary mt-2 py-3 px-6 flex items-center gap-2 hover-scale-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Ask AI Assistant
          </button>
        </div>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-panel glass-panel-hover p-6 flex flex-col justify-between h-48 relative overflow-hidden group">
            {/* Color accent bar */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color}`} />
            
            <div>
              <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{stat.label}</span>
              <h3 className="text-3xl font-extrabold text-slate-100 mt-2 tracking-tight">{stat.value}</h3>
              <span className="text-[11px] text-slate-400 mt-1 block">{stat.desc}</span>
            </div>

            <button
              onClick={() => setActiveView(stat.view)}
              className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1 group-hover:translate-x-1 transition-all duration-300 mt-4 align-bottom"
            >
              {stat.actionLabel}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3 h-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Main Grid: Career Goals & Latest Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core Profile & Focus Area */}
        <div className="lg:col-span-2 glass-panel p-8 space-y-6">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Focus Target Profile
          </h3>
          
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-base font-bold text-slate-200">Full-Stack Engineer (Mid-Level)</h4>
                <span className="text-xs text-slate-500">Selected target discipline</span>
              </div>
              <span className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-bold text-cyan-400 uppercase">
                High Demand
              </span>
            </div>
            
            {/* Focus skills bars */}
            <div className="space-y-3.5 pt-2">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>Backend (Java, Spring Boot, Postgres)</span>
                  <span className="text-violet-400">80% proficiency</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full" style={{ width: '80%' }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>Frontend (React, JavaScript, CSS)</span>
                  <span className="text-cyan-400">65% proficiency</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: '65%' }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>System Architecture / AI APIs</span>
                  <span className="text-pink-400">45% proficiency</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" style={{ width: '45%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendations Module */}
        <div className="glass-panel p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400" /> Active Recommendations
            </h3>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-900/30 border border-white/5 flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 flex-shrink-0">
                  📚
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Study Docker & Microservices</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Identified gap in modern deployment strategies.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/30 border border-white/5 flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 flex-shrink-0">
                  💬
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Practice Mock Behavioral Questions</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Improve response times for leadership questions.</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveView('learning')}
            className="w-full btn-secondary py-3 text-xs font-semibold flex items-center justify-center gap-2 mt-6"
          >
            Start Daily Planner Study
          </button>
        </div>

      </div>
    </div>
  );
}
