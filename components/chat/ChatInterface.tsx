'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useChatStream } from '../../hooks/useChatStream';
import { useSessionRestore } from '../../hooks/useSessionRestore';
import { useChatContext } from '../../hooks/useChatContext';
import { useAuth } from '../../context/AuthContext';
import { fetchChatHistory } from '../../lib/api';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { AgentProgressIndicator } from './AgentProgressIndicator';
import { Bot, Sparkles, Image as ImageIcon, Code, Type, LayoutTemplate, Settings, Link, LayoutDashboard } from 'lucide-react';

export function ChatInterface() {
  const { user } = useAuth();
  const userId = user?.uid || 'guest';
  const { sessionId, isRestored } = useSessionRestore(userId);
  const { messages, sendMessage, isAgentRunning, streamingText, agentProgress, setMessages } = useChatStream(sessionId, userId);
  const { context } = useChatContext();

  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  useEffect(() => {
    // Only attempt to load history when we have a valid session restored
    if (!isRestored || !sessionId) return;

    setIsLoadingHistory(true);
    fetchChatHistory(sessionId, userId)
      .then((res) => {
        if (res?.history?.length) {
          setMessages(res.history.map((m: { role: string; content: string }, i: number) => ({
            id: `hist_${i}`,
            role: m.role,
            content: m.content
          })));
        }
      })
      .catch(() => {
        // Backend may not be running locally — silently ignore and show empty chat
      })
      .finally(() => {
        setIsLoadingHistory(false);
      });
  }, [isRestored, sessionId, userId, setMessages]);

  const handleSend = async (text: string, attachments: any[]) => {
    // Inject page context implicitly
    const contextPrefix = context.pageHint ? `[System Context: ${context.pageHint}] ` : '';
    await sendMessage(contextPrefix + text, attachments);
  };

  return (
    <div className="flex h-screen w-full bg-[#f8f9fa] overflow-hidden font-body text-zinc-900">
      {/* LEFT SIDEBAR (EchoAI Style) */}
      <div className="w-64 flex-shrink-0 bg-white border-r border-stone-200 flex flex-col justify-between hidden md:flex">
        <div className="p-4">
          <div className="flex items-center gap-2 mb-8 px-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-zinc-900">Nayanta <span className="text-orange-600">AI</span></span>
          </div>

          <button className="w-full flex items-center gap-3 px-4 py-3 bg-stone-50 hover:bg-stone-100 rounded-xl transition-colors mb-6 text-sm font-semibold text-zinc-900 border border-stone-200 shadow-sm">
            <Bot className="w-5 h-5" />
            New Chat
          </button>

          <div className="space-y-1">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 px-4 mt-6">Features</p>
            <NavItem icon={<Bot />} label="Chat" active />
            <NavItem icon={<LayoutDashboard />} label="Project" />
            <NavItem icon={<Settings />} label="History" />
            <NavItem icon={<LayoutTemplate />} label="Library" />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 px-4 mt-8 flex justify-between">
              Admin Pages <span className="text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">PRO</span>
            </p>
            <NavItem icon={<Type />} label="All Templates" />
            <NavItem icon={<ImageIcon />} label="New Template" />
            <NavItem icon={<Code />} label="Edit Template" />
          </div>
        </div>

        <div className="p-4 border-t border-stone-100 space-y-1">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 px-4">Settings & Help</p>
          <NavItem icon={<Settings />} label="Settings" />
          <NavItem icon={<Link />} label="Integrations" />
          
          <div className="mt-4 pt-4 border-t border-stone-100 flex items-center gap-3 px-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-400 to-sky flex items-center justify-center text-white font-bold text-sm">
              {user?.displayName ? user.displayName[0] : 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">{user?.displayName || 'Guest User'}</p>
              <p className="text-xs text-stone-500 truncate">{user?.email || 'Not logged in'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-white via-orange-50/40 to-orange-50 relative">
        {/* Top Bar */}
        <div className="h-16 border-b border-stone-200 bg-white/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-6">
            <TopTab label="Dashboard" />
            <TopTab label="Ai Chat" active />
            <TopTab label="Help" />
            <TopTab label="Labs" />
          </div>
          <div className="flex items-center gap-4">
            {/* Theme Toggle (Mocked visually) */}
            <div className="flex bg-stone-100 rounded-full p-1 border border-stone-200">
               <button className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center">☀️</button>
               <button className="w-8 h-8 rounded-full flex items-center justify-center opacity-50">🌙</button>
            </div>
          </div>
        </div>

        {/* Chat Area Container */}
        <div className="flex-1 overflow-hidden flex justify-center w-full relative pt-8 pb-32">
          {isLoadingHistory ? (
            <div className="flex items-center justify-center h-full">
              <div className="w-8 h-8 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="w-full max-w-4xl flex flex-col h-full overflow-hidden">
               {/* Welcome State (EchoAI Style) if no messages */}
               {messages.length === 0 && (
                 <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                   <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
                     <Sparkles className="w-10 h-10 text-orange-500" />
                   </div>
                   <h2 className="text-3xl font-display font-bold mb-2">Welcome to Nayanta AI</h2>
                   <p className="text-stone-500 mb-12">Start by telling me about yourself, or ask a question to begin.</p>
                   
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl">
                     <QuickAction icon={<ImageIcon />} title="Check Eligibility" desc="Find scholarships matching your exact profile instantly." />
                     <QuickAction icon={<Type />} title="Validate Documents" desc="Upload Aadhaar or Marksheets for instant AI validation." />
                     <QuickAction icon={<Code />} title="Draft Application" desc="Generate a complete application essay based on rubrics." />
                   </div>
                 </div>
               )}

               <div className="relative flex-1 overflow-y-auto w-full px-4 py-6 scroll-smooth">
                 <MessageList messages={messages} streamingText={streamingText} />
                 {isAgentRunning && <AgentProgressIndicator progress={agentProgress} />}
               </div>
            </div>
          )}
        </div>

        {/* Floating Input Area (EchoAI style) */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center px-4 z-20 pointer-events-none">
          <div className="w-full max-w-4xl pointer-events-auto">
             <MessageInput onSend={handleSend} disabled={isLoadingHistory || isAgentRunning} />
          </div>
        </div>

      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all ${
      active 
        ? 'bg-orange-50 text-orange-700 font-bold border-l-4 border-orange-500' 
        : 'text-stone-600 hover:bg-stone-50 hover:text-zinc-900 border-l-4 border-transparent'
    }`}>
      <span className={active ? 'text-orange-500' : 'text-stone-400'}>
        {React.cloneElement(icon as React.ReactElement<any>, { size: 18 })}
      </span>
      {label}
    </button>
  );
}

function TopTab({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button className={`text-sm font-semibold transition-colors px-1 py-4 border-b-2 ${
      active ? 'text-zinc-900 border-zinc-900' : 'text-stone-400 border-transparent hover:text-zinc-900'
    }`}>
      {label}
    </button>
  );
}

function QuickAction({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <button className="flex flex-col items-start text-left p-5 bg-white border border-stone-200 rounded-2xl hover:border-orange-300 hover:shadow-md transition-all group">
      <div className="p-2 bg-stone-50 rounded-lg text-stone-500 group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors mb-4">
        {React.cloneElement(icon as React.ReactElement<any>, { size: 20 })}
      </div>
      <h3 className="font-bold text-zinc-900 mb-1">{title}</h3>
      <p className="text-xs text-stone-500 leading-relaxed">{desc}</p>
    </button>
  );
}
