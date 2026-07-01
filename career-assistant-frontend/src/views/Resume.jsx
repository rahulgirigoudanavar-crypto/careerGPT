import React, { useState } from 'react';
import { api } from '../services/api';

export default function Resume() {
  const [activeTab, setActiveTab] = useState('analyze');
  const [uploadType, setUploadType] = useState('file'); // 'file' | 'text'
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = React.useRef(null);

  // Builder States
  const [fullName, setFullName] = useState('');
  const [skills, setSkills] = useState('');
  const [experience, setExperience] = useState('');
  const [buildResult, setBuildResult] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    setAnalysisResult(null);
    setLoading(true);

    try {
      let res;
      if (uploadType === 'file') {
        if (!file) {
          throw new Error('Please select a file to upload.');
        }
        const formData = new FormData();
        formData.append('file', file);
        res = await api.post('/api/resume/upload', formData);
      } else {
        if (!resumeText.trim()) {
          throw new Error('Please enter your resume text.');
        }
        res = await api.post(`/api/resume/analyze?resumeText=${encodeURIComponent(resumeText)}`);
      }

      if (res.success && res.data) {
        setAnalysisResult(res.data);
      } else {
        throw new Error(res.message || 'Analysis request failed.');
      }
    } catch (err) {
      setError(err.message || 'Failed to analyze resume. Make sure the backend is active.');
    } finally {
      setLoading(false);
    }
  };

  const handleBuild = async (e) => {
    e.preventDefault();
    setError('');
    setBuildResult('');
    setLoading(true);

    try {
      const res = await api.post('/api/resume/build', {
        fullName,
        skills: skills.split(','),
        experience
      });
      if (res.success && res.data) {
        setBuildResult(res.data);
      } else {
        throw new Error('Resume generation failed.');
      }
    } catch (err) {
      setError(err.message || 'Failed to build resume. Make sure the backend is active.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Sub navigation Tabs */}
      <div className="flex gap-4 border-b border-slate-800 pb-3">
        <button
          onClick={() => {
            setActiveTab('analyze');
            setError('');
          }}
          className={`text-sm font-semibold pb-2 border-b-2 transition-all ${
            activeTab === 'analyze'
              ? 'border-violet-500 text-violet-400'
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          ATS Resume Analyzer
        </button>
        <button
          onClick={() => {
            setActiveTab('build');
            setError('');
          }}
          className={`text-sm font-semibold pb-2 border-b-2 transition-all ${
            activeTab === 'build'
              ? 'border-violet-500 text-violet-400'
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          Scaffold Resume Builder
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 text-xs font-semibold animate-shake">
          {error}
        </div>
      )}

      {/* Tab Content: Analyze */}
      {activeTab === 'analyze' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Input Panel */}
          <div className="glass-panel p-8 space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-200">Submit Your Resume</h3>
              <p className="text-xs text-slate-500 mt-1">Upload a text file or paste plain text for instant ATS checks, mistakes detection, and feedback.</p>
            </div>

            {/* Input Selection Tabs */}
            <div className="flex gap-2 p-1 bg-slate-950/40 rounded-xl border border-white/5">
              <button
                type="button"
                onClick={() => {
                  setUploadType('file');
                  setError('');
                  fileInputRef.current.click(); // Open file chooser directly
                }}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all truncate px-2 ${
                  uploadType === 'file'
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {file ? `📄 ${file.name}` : 'Upload File (.pdf, .txt)'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setUploadType('text');
                  setError('');
                }}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  uploadType === 'text'
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Paste Text
              </button>
            </div>

            <form onSubmit={handleAnalyze} className="space-y-4">
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                accept=".pdf,.txt,.md"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setFile(e.target.files[0]);
                  }
                }}
              />

              {uploadType === 'file' ? (
                <div className="py-8 text-center text-xs text-slate-400 font-medium">
                  {file ? (
                    <div className="space-y-2 animate-fade-in">
                      <span className="text-3xl block">✅</span>
                      <p className="text-slate-200 font-bold">{file.name}</p>
                      <p className="text-[10px] text-slate-500">Staged from device. Click 'Analyze Resume Fit' below to start.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <span className="text-3xl block">📂</span>
                      <p className="text-slate-500">No file selected yet.</p>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current.click()}
                        className="text-violet-400 hover:text-violet-300 font-semibold underline mt-1 focus:outline-none"
                      >
                        Click to browse file
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400">Resume Plaintext / Markdown</label>
                  <textarea
                    required
                    rows={10}
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your skills, experience, and educational background here..."
                    className="glass-input resize-none w-full"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading || (uploadType === 'file' ? !file : !resumeText.trim())}
                className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 hover-scale-sm"
              >
                {loading ? (
                  <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  'Analyze Resume Fit'
                )}
              </button>
            </form>
          </div>

          {/* Results Panel */}
          <div className="glass-panel p-8 space-y-6 min-h-[400px] flex flex-col justify-between">
            {analysisResult ? (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center gap-6">
                  {/* Circular Gauge displaying real score */}
                  <div className="relative w-24 h-24 rounded-full flex items-center justify-center bg-slate-950 border border-white/5 shadow-inner">
                    <div className="absolute inset-2 rounded-full border-4 border-violet-500/10" />
                    <div className="absolute inset-2 rounded-full border-4 border-violet-500 border-t-transparent animate-spin-slow" />
                    <div className="text-center z-10">
                      <span className="text-2xl font-black text-white">{analysisResult.atsScore}</span>
                      <span className="text-[10px] text-slate-500 block font-semibold uppercase tracking-wider">ATS Score</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">Analysis Completed</h4>
                    <span className={`text-xs font-semibold flex items-center gap-1.5 mt-1 ${
                      analysisResult.atsScore >= 75 ? 'text-emerald-400' : 'text-amber-400'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        analysisResult.atsScore >= 75 ? 'bg-emerald-400' : 'bg-amber-400'
                      }`} />
                      {analysisResult.atsScore >= 75 ? 'Solid candidate match' : 'Needs improvements'}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 pt-2 border-t border-slate-800">
                  <div>
                    <span className="text-xs text-rose-400 font-bold uppercase tracking-wider block mb-2">Detected Mistakes</span>
                    <ul className="space-y-2">
                      {analysisResult.mistakes?.map((mistake, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                          <span className="text-rose-500 flex-shrink-0 mt-0.5">❌</span>
                          <span>{mistake}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider block mb-2">Recommended Solutions</span>
                    <ul className="space-y-2">
                      {analysisResult.solutions?.map((solution, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                          <span className="text-emerald-500 flex-shrink-0 mt-0.5">✅</span>
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="my-auto text-center space-y-3">
                <span className="text-4xl block">📊</span>
                <h4 className="text-sm font-bold text-slate-400">Ready for Analysis</h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto">Upload a text resume file or paste details on the left to see matching metrics and recommendations.</p>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 text-[10px] text-slate-500 leading-relaxed mt-4">
              Tip: Upload your resume in `.txt` or `.md` format to check formatting, structural mistakes, and solutions.
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Build */}
      {activeTab === 'build' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-fade-in">
          {/* Form */}
          <div className="glass-panel p-8 space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-200">Structured Resume Form</h3>
              <p className="text-xs text-slate-500 mt-1">Provide details to generate an ATS-friendly markdown scaffold output.</p>
            </div>

            <form onSubmit={handleBuild} className="space-y-4">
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

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400">Skills (Comma separated)</label>
                <input
                  type="text"
                  required
                  placeholder="Java, Spring Boot, React, SQL"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  className="glass-input"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400">Professional Experience Summary</label>
                <textarea
                  required
                  rows={4}
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="Summarize recent roles, projects, and career milestones..."
                  className="glass-input resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 hover-scale-sm"
              >
                {loading ? (
                  <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  'Generate Resume Template'
                )}
              </button>
            </form>
          </div>

          {/* Scaffold Preview */}
          <div className="glass-panel p-8 space-y-6 min-h-[400px] flex flex-col justify-between">
            {buildResult ? (
              <div className="space-y-4">
                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Generated Scaffold Preview</span>
                <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/5 text-slate-300 text-xs font-mono leading-relaxed max-h-96 overflow-y-auto whitespace-pre-line">
                  {buildResult}
                </div>
              </div>
            ) : (
              <div className="my-auto text-center space-y-3">
                <span className="text-4xl block">📝</span>
                <h4 className="text-sm font-bold text-slate-400">Ready to Generate</h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto">Fill in the profile details on the left to generate an ATS-optimized layout design template.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
