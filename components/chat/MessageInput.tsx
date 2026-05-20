import React, { useState } from 'react';
import { Send, Paperclip, Mic, BrainCircuit, Type } from 'lucide-react';

interface MessageInputProps {
  onSend: (message: string, attachments: any[]) => void;
  disabled?: boolean;
}

export function MessageInput({ onSend, disabled }: MessageInputProps) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSend(text.trim(), []);
      setText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-warmGray-200 shadow-lg p-2 focus-within:ring-2 focus-within:ring-saffron-500 transition-all">
      <textarea
        className="w-full bg-transparent resize-none outline-none text-charcoal placeholder-warmGray-400 p-2 min-h-[60px] max-h-[200px]"
        placeholder="Start your request, and let Nayanta handle everything..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={2}
      />
      
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-warmGray-100">
        {/* Left side actions (EchoAI style) */}
        <div className="flex items-center gap-2">
           <button className="p-2 text-warmGray-400 hover:text-charcoal transition-colors rounded-lg hover:bg-warmGray-50">
             <Paperclip size={18} />
           </button>
           <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-warmGray-500 hover:text-charcoal transition-colors rounded-lg hover:bg-warmGray-50 border border-transparent hover:border-warmGray-200">
             <BrainCircuit size={14} />
             Reasoning
           </button>
           <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-warmGray-500 hover:text-charcoal transition-colors rounded-lg hover:bg-warmGray-50 border border-transparent hover:border-warmGray-200">
             <Type size={14} />
             Writing Style
           </button>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
           <button className="p-2 text-warmGray-400 hover:text-charcoal transition-colors rounded-full hover:bg-warmGray-50">
             <Mic size={18} />
           </button>
           <button 
            onClick={handleSend}
            disabled={!text.trim() || disabled}
            className="w-10 h-10 rounded-full bg-saffron-500 text-white flex items-center justify-center hover:bg-saffron-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-colors"
           >
             <Send size={18} className="ml-1" />
           </button>
        </div>
      </div>
    </div>
  );
}
