'use client';

import React from 'react';
import { Bot, X } from 'lucide-react';
import { useChatContext } from '../../hooks/useChatContext';
import { ChatInterface } from './ChatInterface';

import { usePathname } from 'next/navigation';

export function GlobalChatWidget() {
  const { isChatOpen, setIsChatOpen } = useChatContext();
  const pathname = usePathname();

  // Don't show the widget on the dedicated /chat page
  if (pathname === '/chat') return null;

  return (
    <>
      {/* Floating Action Button */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-tr from-orange-500 to-amber-400 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30 hover:scale-110 transition-transform group"
          aria-label="Open AI Chat"
        >
          <Bot className="w-8 h-8 text-white group-hover:animate-pulse" />
        </button>
      )}

      {/* Full Screen Overlay Modal */}
      {isChatOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          {/* We need a close button above or inside the interface */}
          <div className="absolute top-4 right-4 z-[60]">
            <button
              onClick={() => setIsChatOpen(false)}
              className="w-10 h-10 bg-white/80 hover:bg-white backdrop-blur-md rounded-full shadow-sm border border-stone-200 flex items-center justify-center transition-transform hover:scale-105"
            >
              <X className="w-5 h-5 text-zinc-900" />
            </button>
          </div>
          
          <div className="flex-1 w-full h-full overflow-hidden">
            <ChatInterface />
          </div>
        </div>
      )}
    </>
  );
}
