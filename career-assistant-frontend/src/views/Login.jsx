import React, { useState } from 'react';
import { api } from '../services/api';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        if (!fullName || !email || !password) {
          throw new Error('All fields are required.');
        }
        await api.register(fullName, email, password);
      } else {
        if (!email || !password) {
          throw new Error('Please enter email and password.');
        }
        await api.login(email, password);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-950">
      {/* Background neon blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />

      {/* Main glass card container */}
      <div className="w-full max-w-5xl h-[650px] grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden glass-panel border border-white/5 shadow-2xl relative z-10">
        
        {/* Left Side: Animated Brand Promo */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-slate-900/60 to-slate-950/80 border-r border-white/5 relative">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-white animate-spin-slow">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21l8.904-4.474m-8.904-.622L4 15.25m0 0l2.25-4.088a4.5 4.5 0 015.155-2.197l2.25.75m3.75 3.03v.75m0-3.75v.75" />
              </svg>
            </div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">CareerAI</h2>
          </div>

          <div className="space-y-6 my-auto">
            <span className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-400 uppercase tracking-widest">
              AI-Powered Suite
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
              Design Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-300">Professional Journey</span> Effortlessly.
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed">
              Unlock intelligent tools designed to optimize your resume, prepare you for coding tests, simulate mock interviews, and predict salaries. Build with Spring Boot and React.
            </p>

            {/* Glowing active features grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" /> AI Resume Reviewer
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Interactive Study Planners
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Mock Coding Labs
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Matchmaking Analytics
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-600">
            Powered by Gemini AI Engine &bull; Security Secured via Spring Boot JWT
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="flex flex-col justify-center p-12 bg-slate-900/30 backdrop-blur-md relative">
          <div className="max-w-md w-full mx-auto space-y-8">
            
            {/* Form Toggle Tabs */}
            <div className="flex gap-2 p-1 bg-slate-950/40 rounded-xl border border-white/5">
              <button
                type="button"
                onClick={() => {
                  setIsRegister(false);
                  setError('');
                }}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${
                  !isRegister
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRegister(true);
                  setError('');
                }}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${
                  isRegister
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Register
              </button>
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 text-xs font-semibold animate-shake">
                {error}
              </div>
            )}

            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-4">
                {isRegister && (
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-400">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="glass-input"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="glass-input"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="glass-input"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 hover-scale-sm"
                >
                  {loading ? (
                    <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  ) : (
                    isRegister ? 'Create Account' : 'Sign In'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
