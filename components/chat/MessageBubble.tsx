import React from 'react';
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
}

export function MessageBubble({ role, content }: MessageBubbleProps) {
  const isUser = role === 'user';

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[80%] gap-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
            isUser ? 'bg-gradient-to-tr from-saffron-400 to-sky text-white' : 'bg-charcoal text-white'
          }`}>
            {isUser ? <User size={16} /> : <Bot size={16} />}
          </div>
        </div>

        {/* Bubble */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div className="flex items-center gap-2 mb-1 px-1">
            <span className="text-xs font-bold text-warmGray-500">{isUser ? 'You' : 'Nayanta'}</span>
          </div>
          
          <div className={`px-5 py-3.5 rounded-2xl ${
            isUser 
              ? 'bg-saffron-50 text-charcoal rounded-tr-sm border border-saffron-100' 
              : 'bg-warmGray-50 text-charcoal rounded-tl-sm border border-warmGray-100'
          }`}>
            <div className="prose prose-sm prose-saffron max-w-none">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
