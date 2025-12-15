import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [messages, setMessages] = useState<Array<{ type: 'ai' | 'user'; text: string }>>([
    {
      type: 'ai',
      text: "Hi there! 👋 I'm your sourcing partner. I can help you draft project briefs, suggest search angles, or analyze expert profiles. Where should we start?",
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const isActive = (path: string) => location.pathname === path || (path === '/' && location.pathname === '/dashboard');

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    setMessages([...messages, { type: 'user', text: inputValue }]);
    setInputValue('');

    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          type: 'ai',
          text: "I understand. Let me help you with that. You can create a new project by clicking 'New Project' in the sidebar.",
        },
      ]);
    }, 1000);
  };

  return (
    <aside className="w-[340px] bg-white border-r border-slate-200 flex flex-col flex-shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-30 relative">
      {/* Brand Header */}
      <div className="h-16 px-6 flex items-center border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-800 rounded-lg flex items-center justify-center shadow-lg shadow-brand-800/20">
            <span className="text-white font-bold text-lg">I</span>
          </div>
          <span className="font-bold text-xl text-slate-900 tracking-tight">Infoquest</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="px-4 py-6 space-y-1 flex-shrink-0">
        <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Platform</p>

        <button
          onClick={() => handleNavigation('/dashboard')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors group ${
            isActive('/dashboard')
              ? 'text-brand-800 bg-brand-50'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <svg className="w-5 h-5 opacity-80 group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          Dashboard
        </button>

        <button
          onClick={() => handleNavigation('/new-project')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors group ${
            isActive('/new-project')
              ? 'text-brand-800 bg-brand-50'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <svg className="w-5 h-5 opacity-70 group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16m8-8H4" />
          </svg>
          New Project
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors group">
          <svg className="w-5 h-5 opacity-70 group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          Past Projects
        </button>
      </div>

      {/* AI Copilot Section */}
      <div className="flex-1 flex flex-col border-t border-slate-100 bg-slate-50/50">
        <div className="px-6 py-4 flex justify-between items-center border-b border-slate-100/50 bg-white/50 backdrop-blur-sm sticky top-0">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse"></div>
            </div>
            <span className="text-sm font-semibold text-slate-800 tracking-tight">IQ Co-pilot</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-brand-50 text-brand-700 border border-brand-100">BETA</span>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 custom-scrollbar">
          {messages.map((msg, idx) => (
            <div key={idx} className="flex gap-3">
              {msg.type === 'ai' && (
                <>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-800 to-brand-600 flex-shrink-0 flex items-center justify-center text-white shadow-md">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1 max-w-[85%]">
                    <div className="bg-white p-3.5 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm text-sm text-slate-600 leading-relaxed">
                      {msg.text}
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-200">
          <div className="relative group">
            <input
              type="text"
              placeholder="Ask Co-pilot anything..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:bg-white transition-all placeholder:text-slate-400 shadow-inner"
            />
            <button onClick={handleSendMessage} className="absolute right-2 top-2 p-1.5 text-brand-600 hover:text-brand-800 hover:bg-brand-50 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-200 bg-white">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
          <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold border-2 border-white shadow-sm">TB</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">Talal Bazerbachi</p>
            <p className="text-xs text-slate-500 truncate">Pro Plan</p>
          </div>
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
          </svg>
        </div>
      </div>
    </aside>
  );
}