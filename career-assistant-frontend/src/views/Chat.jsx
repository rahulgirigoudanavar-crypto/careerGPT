import React, { useState, useRef, useEffect } from 'react';
import { api } from '../services/api';

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      sender: 'assistant',
      text: 'Hello! I am your AI Career Assistant. Ask me anything about job hunting, resumes, interviews, study strategies, or salary predictions.'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    if (!textToSend) setInput('');
    setError('');

    // Append user message
    setMessages((prev) => [...prev, { sender: 'user', text }]);
    setLoading(true);

    try {
      const res = await api.post('/api/chat', {
        message: text,
        context: 'Direct chat assistant portal'
      });
      
      if (res.success && res.data) {
        setMessages((prev) => [...prev, { sender: 'assistant', text: res.data }]);
      } else {
        throw new Error('No response returned from the AI.');
      }
    } catch (err) {
      setError(err.message || 'Failed to send message. Please ensure the backend is running.');
      setMessages((prev) => [
        ...prev,
        { sender: 'assistant', text: 'Sorry, I encountered an error connecting to the API. Could you try again?' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    { label: 'Review my resume structure', text: 'How should I structure my resume for a Full-Stack developer position?' },
    { label: 'Coding interview tips', text: 'What are the best strategies to prepare for a mock coding interview?' },
    { label: 'Salary negotiation', text: 'Can you give me tips on negotiating my salary for a software engineer role?' },
    { label: 'Generate study plan', text: 'Help me draft a study planner for mastering React and Docker in 4 weeks.' }
  ];

  return (
    <div className="flex gap-6 h-[calc(100vh-80px)] p-6 max-w-7xl mx-auto animate-fade-in">
      
      {/* Suggestions Sidebar panel */}
      <div className="hidden lg:flex flex-col gap-4 w-72 flex-shrink-0 glass-panel p-6 justify-between h-full">
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
            💡 Quick Prompts
          </h3>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Click any prompt suggestion below to immediately start a conversation with the AI Career assistant.
          </p>
          <div className="space-y-3 pt-2">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => handleSend(s.text)}
                disabled={loading}
                className="w-full text-left text-xs p-3.5 rounded-xl bg-slate-900/40 hover:bg-slate-800/60 border border-white/5 hover:border-violet-500/20 text-slate-300 hover:text-slate-100 transition-all font-medium leading-relaxed block"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-violet-600/5 border border-violet-500/10 text-[10px] text-slate-500 leading-relaxed">
          <strong className="text-violet-400 block mb-1">AI Service Configuration:</strong>
          Currently operating in <strong>Stub Mode</strong>. You can switch to a real OpenAI API key in <code>application.yml</code>.
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 glass-panel flex flex-col h-full overflow-hidden relative">
        {/* Chat header */}
        <div className="p-4 border-b border-slate-800 bg-slate-900/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
            🤖
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-200">Career Consultant Bot</h4>
            <span className="text-[10px] text-slate-500 font-medium">Ready to review and optimize</span>
          </div>
        </div>

        {/* Error notification banner */}
        {error && (
          <div className="p-3 bg-red-950/20 border-b border-red-500/20 text-red-400 text-xs font-semibold text-center">
            {error}
          </div>
        )}

        {/* Message logs area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((m, idx) => {
            const isUser = m.sender === 'user';
            return (
              <div
                key={idx}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-slide-up`}
              >
                <div
                  className={`max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed ${
                    isUser
                      ? 'bg-gradient-to-tr from-violet-600 to-indigo-600 text-white rounded-br-none shadow-lg shadow-violet-500/10'
                      : 'bg-slate-900/60 border border-white/5 text-slate-200 rounded-bl-none'
                  }`}
                >
                  <p>{m.text}</p>
                </div>
              </div>
            );
          })}

          {/* Loading typing indicator bubble */}
          {loading && (
            <div className="flex justify-start animate-pulse">
              <div className="max-w-[75%] p-4 rounded-2xl bg-slate-900/60 border border-white/5 text-slate-400 rounded-bl-none flex items-center gap-1.5">
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat input form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 border-t border-slate-800 bg-slate-950/20 flex gap-3 items-center"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder="Type your message to the AI Consultant..."
            className="flex-1 glass-input py-3.5"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="btn-primary p-3.5 flex items-center justify-center rounded-xl flex-shrink-0"
            style={{ minWidth: '50px' }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </form>

      </div>
    </div>
  );
}
