'use client';

import React from 'react';
import type { StateTransition, ApplicationState } from '@/types';
import { format } from 'date-fns'; // Using browser Intl as fallback if date-fns not here
import { Check, Circle, Loader2 } from 'lucide-react';

interface StatusTimelineProps {
  history: StateTransition[];
  currentState: ApplicationState;
}

export function StatusTimeline({ history, currentState }: StatusTimelineProps) {
  const formatDate = (dateStr: string) => {
    try {
      return new Intl.DateTimeFormat('en-IN', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
      }).format(new Date(dateStr));
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="space-y-8 py-4">
      {history.map((item, index) => {
        const isLast = index === history.map.length - 1;
        const isCurrent = item.to === currentState;
        
        return (
          <div key={index} className="relative pl-10 flex flex-col group">
            {/* Vertical Line */}
            <div className={`absolute left-[11px] top-7 bottom-[-2rem] w-[2px] ${isLast ? 'hidden' : 'bg-warmGray-100 group-hover:bg-saffron-100 transition-colors'}`} />
            
            {/* Icon */}
            <div className={`absolute left-0 top-0 w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 transition-all ${
              isCurrent 
                ? 'bg-saffron-500 border-saffron-500 shadow-saffron scale-125' 
                : 'bg-success border-success text-white'
            }`}>
              {isCurrent ? (
                <Loader2 className="w-3 h-3 text-white animate-spin" />
              ) : (
                <Check className="w-3 h-3" strokeWidth={4} />
              )}
            </div>

            {/* Content */}
            <div className={`${isCurrent ? 'bg-saffron-50/50 p-4 rounded-2xl border border-saffron-100' : ''} transition-all`}>
              <div className="flex justify-between items-start mb-1">
                <h4 className={`text-sm font-bold uppercase tracking-tight ${isCurrent ? 'text-saffron-700' : 'text-charcoal'}`}>
                  {item.to.replace(/_/g, ' ')}
                </h4>
                <span className="text-[10px] font-medium text-warmGray-400">
                  {formatDate(item.timestamp)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-warmGray-300 uppercase tracking-widest">{item.agentName}</span>
                {item.note && (
                  <>
                    <div className="w-1 h-1 rounded-full bg-warmGray-200" />
                    <p className="text-xs text-warmGray-500">{item.note}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Future Step Marker */}
      {!['SUBMITTED', 'REJECTED', 'RESOLVED'].includes(currentState) && (
        <div className="relative pl-10 opacity-30">
          <div className="absolute left-[11px] top-3 bottom-0 w-[2px] border-l-2 border-dashed border-warmGray-200" />
          <div className="absolute left-0 top-0 w-6 h-6 rounded-full border-2 border-dashed border-warmGray-200" />
          <div className="py-2">
            <h4 className="text-sm font-bold uppercase tracking-tight text-warmGray-400">Next Steps</h4>
            <p className="text-xs text-warmGray-300 italic">Agent is preparing the next phase...</p>
          </div>
        </div>
      )}
    </div>
  );
}
