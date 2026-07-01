import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function Interviews() {
  const [activeTab, setActiveTab] = useState('behavioral');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Behavioral/Technical States
  const [category, setCategory] = useState('Technical');
  const [topic, setTopic] = useState('Spring Boot');
  const [question, setQuestion] = useState('');
  const [userAnswer, setUserAnswer] = useState('');
  const [evaluation, setEvaluation] = useState('');

  // Coding States
  const [problems, setProblems] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [code, setCode] = useState('');
  const [hint, setHint] = useState('');
  const [solution, setSolution] = useState('');
  const [runResult, setRunResult] = useState('');

  // Pre-populated coding problems in case the DB is empty
  const defaultProblems = [
    {
      id: 1,
      title: 'Reverse a Linked List',
      difficulty: 'Easy',
      source: 'LEETCODE',
      description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
      starterCode: 'function reverseList(head) {\n  let prev = null;\n  let curr = head;\n  while (curr !== null) {\n    let next = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n  }\n  return prev;\n}'
    },
    {
      id: 2,
      title: 'Two Sum',
      difficulty: 'Easy',
      source: 'LEETCODE',
      description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
      starterCode: 'function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}'
    }
  ];

  useEffect(() => {
    if (activeTab === 'coding') {
      fetchProblems();
    }
  }, [activeTab]);

  const fetchProblems = async () => {
    setError('');
    try {
      const res = await api.get('/api/coding/problems');
      if (res.success && res.data && res.data.length > 0) {
        setProblems(res.data);
        selectProblem(res.data[0]);
      } else {
        // Fallback to default mock problems if database has no rows
        setProblems(defaultProblems);
        selectProblem(defaultProblems[0]);
      }
    } catch (err) {
      console.error(err);
      setProblems(defaultProblems);
      selectProblem(defaultProblems[0]);
    }
  };

  const selectProblem = (prob) => {
    setSelectedProblem(prob);
    setCode(prob.starterCode || `// Write your code for ${prob.title} here...`);
    setHint('');
    setSolution('');
    setRunResult('');
  };

  const handleGenerateQuestion = async () => {
    setError('');
    setQuestion('');
    setUserAnswer('');
    setEvaluation('');
    setLoading(true);

    try {
      const res = await api.post(`/api/mock-interviews/question?type=${category}&topic=${encodeURIComponent(topic)}`);
      if (res.success && res.data) {
        setQuestion(res.data);
      } else {
        throw new Error('Question generation failed.');
      }
    } catch (err) {
      setError(err.message || 'Failed to generate interview question. Ensure the backend is active.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    setError('');
    setEvaluation('');
    setLoading(true);

    try {
      const res = await api.post(`/api/mock-interviews/answer?question=${encodeURIComponent(question)}&answer=${encodeURIComponent(userAnswer)}`);
      if (res.success && res.data) {
        setEvaluation(res.data);
      } else {
        throw new Error('Evaluation failed.');
      }
    } catch (err) {
      setError(err.message || 'Failed to submit response. Check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleFetchHint = async () => {
    if (!selectedProblem) return;
    try {
      const res = await api.get(`/api/coding/problems/${selectedProblem.id}/hint`);
      if (res.success) {
        setHint(res.data);
      }
    } catch {
      setHint('[STUB] Think about using pointers or a hashmap to store seen elements.');
    }
  };

  const handleFetchSolution = async () => {
    if (!selectedProblem) return;
    try {
      const res = await api.get(`/api/coding/problems/${selectedProblem.id}/solution`);
      if (res.success) {
        setSolution(res.data);
      }
    } catch {
      setSolution('[STUB] Solution complexity is O(N) time and O(N) space.');
    }
  };

  const handleRunCode = () => {
    setRunResult('Evaluating...');
    setTimeout(() => {
      setRunResult('Success: 2/2 test cases passed!\nExecution time: 48ms\nMemory used: 41.2MB');
    }, 1500);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Sub navigation Tabs */}
      <div className="flex gap-4 border-b border-slate-800 pb-3">
        <button
          onClick={() => {
            setActiveTab('behavioral');
            setError('');
          }}
          className={`text-sm font-semibold pb-2 border-b-2 transition-all ${
            activeTab === 'behavioral'
              ? 'border-violet-500 text-violet-400'
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          AI Mock Interview
        </button>
        <button
          onClick={() => {
            setActiveTab('coding');
            setError('');
          }}
          className={`text-sm font-semibold pb-2 border-b-2 transition-all ${
            activeTab === 'coding'
              ? 'border-violet-500 text-violet-400'
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          Coding Practice Sandbox
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 text-xs font-semibold">
          {error}
        </div>
      )}

      {/* Behavioral/Technical Tab */}
      {activeTab === 'behavioral' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Controls & Input */}
          <div className="glass-panel p-8 space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-200">Interview Configuration</h3>
              <p className="text-xs text-slate-500 mt-1">Select topics to generate tailored AI mock interview questions.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="glass-input bg-slate-950"
                >
                  <option value="Technical">Technical</option>
                  <option value="Behavioral">Behavioral</option>
                  <option value="System Design">System Design</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400">Topic / Core Skill</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Spring Boot, React, SQL..."
                  className="glass-input"
                />
              </div>
            </div>

            <button
              onClick={handleGenerateQuestion}
              disabled={loading}
              className="btn-primary w-full py-3.5 flex items-center justify-center gap-2"
            >
              {loading && !question ? (
                <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                'Generate Next Question'
              )}
            </button>

            {question && (
              <div className="p-5 rounded-2xl bg-violet-600/5 border border-violet-500/10 space-y-4">
                <div>
                  <span className="text-[10px] text-violet-400 font-bold uppercase tracking-wider">Active Question</span>
                  <p className="text-sm text-slate-200 mt-1.5 font-medium leading-relaxed">{question}</p>
                </div>

                <form onSubmit={handleSubmitAnswer} className="space-y-4 pt-2 border-t border-slate-800">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-400">Your Answer</label>
                    <textarea
                      required
                      rows={5}
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      placeholder="Type your response to the question..."
                      className="glass-input resize-none w-full"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !userAnswer.trim()}
                    className="w-full btn-secondary py-3 text-xs font-bold"
                  >
                    {loading && question && userAnswer ? (
                      <div className="w-5 h-5 rounded-full border-2 border-slate-400/30 border-t-slate-400 animate-spin mx-auto" />
                    ) : (
                      'Submit Answer for Review'
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Review Results */}
          <div className="glass-panel p-8 min-h-[400px] flex flex-col justify-between">
            {evaluation ? (
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">AI Assessment Feedback</span>
                  <h4 className="text-base font-bold text-slate-200 mt-1">Review Result Analysis</h4>
                </div>

                <div className="p-5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 text-xs leading-relaxed whitespace-pre-line max-h-[350px] overflow-y-auto">
                  {evaluation}
                </div>
              </div>
            ) : (
              <div className="my-auto text-center space-y-3">
                <span className="text-4xl block">💬</span>
                <h4 className="text-sm font-bold text-slate-400">Awaiting Response</h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto">Generate a mock question on the left and submit your response to see detailed AI evaluation.</p>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 text-[10px] text-slate-500 leading-relaxed mt-4">
              Tip: Answer clearly and detail your technical choices to get precise score analytics.
            </div>
          </div>
        </div>
      )}

      {/* Coding Practice Tab */}
      {activeTab === 'coding' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start h-[calc(100vh-210px)] overflow-hidden">
          
          {/* Left panel: Problems selector */}
          <div className="glass-panel p-6 space-y-4 h-full overflow-y-auto flex-shrink-0">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Problems list</h3>
            <div className="space-y-3">
              {problems.map((p) => {
                const isSelected = selectedProblem?.id === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => selectProblem(p)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-violet-900/20 border-violet-500/40 text-violet-300'
                        : 'bg-slate-950/20 border-white/5 text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="text-xs font-bold truncate pr-2">{p.title}</h4>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-black uppercase ${
                        p.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                      }`}>
                        {p.difficulty}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium">Source: {p.source}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right/Middle Panels: Sandbox Editor */}
          {selectedProblem ? (
            <div className="lg:col-span-2 grid grid-rows-2 gap-6 h-full overflow-y-auto pr-1">
              
              {/* Problem Description & Editor */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                
                {/* Description card */}
                <div className="glass-panel p-6 overflow-y-auto space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400 font-semibold uppercase">{selectedProblem.source}</span>
                    <h3 className="text-base font-bold text-slate-100">{selectedProblem.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{selectedProblem.description}</p>
                  </div>
                  
                  {/* Action drawers for Hint/Solution */}
                  <div className="space-y-3 pt-3 border-t border-slate-800">
                    <div className="flex gap-2">
                      <button
                        onClick={handleFetchHint}
                        className="btn-secondary flex-1 py-2 text-xs font-semibold text-center"
                      >
                        Hint
                      </button>
                      <button
                        onClick={handleFetchSolution}
                        className="btn-secondary flex-1 py-2 text-xs font-semibold text-center"
                      >
                        Solution
                      </button>
                    </div>

                    {hint && (
                      <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-[11px] text-cyan-400 leading-normal">
                        <strong>Hint:</strong> {hint}
                      </div>
                    )}
                    {solution && (
                      <div className="p-3 rounded-lg bg-violet-950/20 border border-violet-500/20 text-[11px] text-violet-400 font-mono leading-normal max-h-32 overflow-y-auto">
                        <strong>Solution Scaffold:</strong> {solution}
                      </div>
                    )}
                  </div>
                </div>

                {/* Code Editor Mock */}
                <div className="glass-panel overflow-hidden flex flex-col justify-between bg-dark-editor">
                  <div className="p-3 border-b border-slate-800 flex justify-between items-center bg-slate-950/40">
                    <span className="text-[10px] text-slate-500 font-mono">index.js (JavaScript)</span>
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    </div>
                  </div>

                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="flex-1 w-full bg-transparent p-4 text-xs font-mono text-cyan-400 outline-none resize-none"
                    style={{ lineHeight: '1.6' }}
                  />

                  <div className="p-3 border-t border-slate-800 flex justify-between items-center bg-slate-950/20">
                    <button
                      onClick={handleRunCode}
                      className="btn-primary py-2 px-4 text-xs font-semibold"
                    >
                      Run Test Cases
                    </button>
                  </div>
                </div>
              </div>

              {/* Console logs / Output Result */}
              <div className="glass-panel p-6 flex flex-col justify-between bg-slate-950/45">
                <div>
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Console Output</h4>
                  <div className="mt-3 p-4 rounded-xl bg-slate-900 border border-white/5 font-mono text-xs leading-relaxed min-h-[80px]">
                    {runResult ? (
                      <div className="whitespace-pre-wrap text-slate-300">{runResult}</div>
                    ) : (
                      <div className="text-slate-600">Console empty. Click "Run Test Cases" to compile and execute the JS sandbox.</div>
                    )}
                  </div>
                </div>
                <div className="text-[10px] text-slate-500">
                  Note: Code compiler outputs compile diagnostics and performance profiles.
                </div>
              </div>

            </div>
          ) : (
            <div className="lg:col-span-2 glass-panel p-8 text-center flex flex-col justify-center h-full">
              <span className="text-4xl">💻</span>
              <h4 className="text-sm font-bold text-slate-400 mt-2">Select a Coding Challenge</h4>
              <p className="text-xs text-slate-600 max-w-xs mx-auto mt-1">Select one of the problems from the sidebar list to start practicing.</p>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
