import React from 'react';
import { Loader2 } from 'lucide-react';

interface AgentProgressIndicatorProps {
  progress: any;
}

export function AgentProgressIndicator({ progress }: AgentProgressIndicatorProps) {
  if (!progress) return null;

  return (
    <div className="flex w-full mb-6 justify-start">
      <div className="flex max-w-[80%] gap-4 flex-row">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-sky text-white shadow-sm">
            <Loader2 size={16} className="animate-spin" />
          </div>
        </div>

        {/* Bubble */}
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-2 mb-1 px-1">
             <span className="text-xs font-bold text-sky-700">{progress.agentName || 'Agent running...'}</span>
          </div>
          
          <div className="px-5 py-3.5 rounded-2xl bg-sky/5 text-sky-900 rounded-tl-sm border border-sky/10">
            <div className="text-sm font-semibold flex items-center gap-2">
              Processing request
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </span>
            </div>
            {progress.layer && (
              <p className="text-xs mt-2 opacity-70">
                Layer {progress.layer}: {progress.passed ? '✓' : '...'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
