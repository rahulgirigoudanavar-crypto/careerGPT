import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function Jobs() {
  const [activeTab, setActiveTab] = useState('recommendations');
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  // Fallback high-quality mock recommendations if database list is empty
  const defaultJobs = [
    {
      id: 1,
      jobTitle: 'Junior Java Developer',
      company: { name: 'Google', location: 'Mountain View, CA' },
      salaryRange: '$120,000 - $145,000',
      description: 'Join the Google Cloud core services team. Work with high-performance Spring Boot architectures, PostgreSQL schemas, and containerized Google Cloud infrastructure.',
      skillsRequired: 'Java, Spring Boot, Postgres, Docker'
    },
    {
      id: 2,
      jobTitle: 'Full-Stack Developer (React & Node)',
      company: { name: 'Stripe', location: 'San Francisco, CA (Hybrid)' },
      salaryRange: '$135,000 - $160,000',
      description: 'Build checkout SDK dashboards. Work with React, TypeScript, stateful micro-frontends, and secure high-frequency transaction API development.',
      skillsRequired: 'React, JavaScript, TypeScript, REST APIs'
    },
    {
      id: 3,
      jobTitle: 'Backend Engineer (Spring Core)',
      company: { name: 'Netflix', location: 'Los Gatos, CA' },
      salaryRange: '$180,000 - $220,000',
      description: 'Optimize streaming discovery algorithms. Develop distributed Java backend applications handling millions of operations per second.',
      skillsRequired: 'Java, Spring, Microservices, Redis'
    }
  ];

  useEffect(() => {
    fetchJobs();
    fetchApplied();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/api/jobs/recommendations');
      if (res.success && res.data && res.data.length > 0) {
        setJobs(res.data);
      } else {
        setJobs(defaultJobs);
      }
    } catch (err) {
      console.error(err);
      setJobs(defaultJobs);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplied = async () => {
    try {
      const res = await api.get('/api/jobs/applied');
      if (res.success && res.data) {
        setAppliedJobs(res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (id) => {
    setStatusMessage('');
    try {
      const res = await api.post(`/api/jobs/${id}/save`);
      if (res.success) {
        setStatusMessage(res.message || 'Job successfully saved!');
        setTimeout(() => setStatusMessage(''), 3000);
      }
    } catch (err) {
      setError(err.message || 'Failed to save job.');
    }
  };

  const handleApply = async (id, jobTitle, companyName) => {
    setStatusMessage('');
    try {
      const res = await api.post(`/api/jobs/${id}/apply`);
      if (res.success) {
        setStatusMessage(res.message || 'Application successfully recorded!');
        // Update local applied history list locally for immediate feedback
        setAppliedJobs((prev) => [
          ...prev,
          {
            id: Date.now(),
            appliedAt: new Date().toISOString(),
            jobRecommendation: { jobTitle, company: { name: companyName } }
          }
        ]);
        setTimeout(() => setStatusMessage(''), 3000);
      }
    } catch (err) {
      setError(err.message || 'Failed to record application.');
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-fade-in">
      
      {/* Sub navigation Tabs */}
      <div className="flex gap-4 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('recommendations')}
          className={`text-sm font-semibold pb-2 border-b-2 transition-all ${
            activeTab === 'recommendations'
              ? 'border-violet-500 text-violet-400'
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          Recommended Matches
        </button>
        <button
          onClick={() => setActiveTab('applied')}
          className={`text-sm font-semibold pb-2 border-b-2 transition-all ${
            activeTab === 'applied'
              ? 'border-violet-500 text-violet-400'
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          Application History ({appliedJobs.length})
        </button>
      </div>

      {statusMessage && (
        <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 text-xs font-semibold animate-fade-in">
          {statusMessage}
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 text-xs font-semibold">
          {error}
        </div>
      )}

      {/* Recommended Matches Tab */}
      {activeTab === 'recommendations' && (
        <div className="space-y-6">
          {loading ? (
            <div className="flex justify-center p-12">
              <div className="w-10 h-10 rounded-full border-4 border-violet-500/20 border-t-violet-500 animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {jobs.map((job) => {
                // Generate a mockup match percentage between 75 and 96
                const mockMatchPercentage = Math.floor(Math.random() * (96 - 75 + 1)) + 75;
                return (
                  <div key={job.id} className="glass-panel p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-l-4 border-l-violet-500">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="text-base font-bold text-slate-200">{job.jobTitle}</h3>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-violet-500/10 border border-violet-500/20 text-violet-400 font-bold uppercase">
                          {mockMatchPercentage}% Match
                        </span>
                      </div>
                      
                      <div className="flex gap-4 text-xs text-slate-400">
                        <span className="flex items-center gap-1">🏢 {job.company?.name || 'Company'}</span>
                        <span className="flex items-center gap-1">📍 {job.company?.location || 'Remote'}</span>
                        <span className="flex items-center gap-1">💰 {job.salaryRange || '$100k+'}</span>
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed pt-1.5">{job.description}</p>
                      
                      <div className="pt-2 flex flex-wrap gap-1.5">
                        {job.skillsRequired?.split(',').map((skill, sIdx) => (
                          <span key={sIdx} className="text-[9px] px-2 py-0.5 rounded-full bg-slate-900 border border-white/5 text-slate-400">
                            {skill.trim()}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex md:flex-col gap-2 w-full md:w-auto">
                      <button
                        onClick={() => handleApply(job.id, job.jobTitle, job.company?.name)}
                        className="btn-primary flex-1 md:flex-initial py-2.5 px-6 text-xs"
                      >
                        Quick Apply
                      </button>
                      <button
                        onClick={() => handleSave(job.id)}
                        className="btn-secondary flex-1 md:flex-initial py-2.5 px-6 text-xs text-center"
                      >
                        Save Job
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Application History Tab */}
      {activeTab === 'applied' && (
        <div className="space-y-6">
          {appliedJobs.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {appliedJobs.map((app) => (
                <div key={app.id} className="glass-panel p-5 flex justify-between items-center bg-slate-900/20">
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">{app.jobRecommendation?.jobTitle || 'Developer'}</h4>
                    <span className="text-xs text-slate-500 block mt-0.5">Company: {app.jobRecommendation?.company?.name || 'Partner'}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-emerald-400 font-bold uppercase block">Applied</span>
                    <span className="text-[10px] text-slate-500 mt-1 block">
                      {new Date(app.appliedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 space-y-3 glass-panel">
              <span className="text-4xl block">📁</span>
              <h4 className="text-sm font-bold text-slate-400">No applications yet</h4>
              <p className="text-xs text-slate-600 max-w-xs mx-auto">Explore recommendations on the first tab and hit "Quick Apply" to begin matching.</p>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
