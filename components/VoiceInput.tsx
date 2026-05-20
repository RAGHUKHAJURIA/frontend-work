'use client';

import React from 'react';
import { useVoiceInput } from '@/hooks/useVoiceInput';
import { Mic, MicOff, AlertCircle } from 'lucide-react';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  fieldLabel: string;
}

export function VoiceInput({ onTranscript, fieldLabel }: VoiceInputProps) {
  const { transcript, isListening, isSupported, startListening, stopListening } = useVoiceInput();

  React.useEffect(() => {
    if (transcript && !isListening) {
      onTranscript(transcript);
    }
  }, [transcript, isListening, onTranscript]);

  if (!isSupported) {
    return (
      <button 
        disabled
        className="p-2 text-warmGray-300 cursor-not-allowed group relative"
        title="Voice input not supported in this browser"
      >
        <MicOff className="w-5 h-5" />
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-charcoal text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity">
          Not supported in this browser (Use Chrome)
        </span>
      </button>
    );
  }

  return (
    <div className="relative flex items-center gap-2">
      <button
        type="button"
        onClick={isListening ? stopListening : startListening}
        className={`p-2 rounded-full transition-all ${
          isListening 
            ? 'bg-danger text-white animate-pulse-glow' 
            : 'bg-warmGray-100 text-charcoal hover:bg-warmGray-200'
        }`}
        aria-label={`Record ${fieldLabel}`}
      >
        <Mic className="w-5 h-5" />
      </button>
      
      {isListening && (
        <div className="absolute left-10 w-64 bg-white shadow-lg border border-saffron-100 rounded-xl p-3 z-20 animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-danger animate-pulse" />
            <span className="text-[10px] font-bold text-danger uppercase tracking-tighter">Listening...</span>
          </div>
          <p className="text-sm italic text-charcoal/70 min-h-[1.5rem]">
            {transcript || 'Speak now...'}
          </p>
        </div>
      )}
    </div>
  );
}
