'use client';

import React from 'react';
import { Check, X, Loader2, Info, ShieldCheck, User, Calendar, MapPin, QrCode, FileCheck, Landmark } from 'lucide-react';
import type { LayerResult } from '@/types';

interface ValidationProgressProps {
  layers: LayerResult[];
  isRunning: boolean;
}

const layerIcons: Record<number, React.ElementType> = {
  1: User,        // Cross-doc consistency
  2: Calendar,    // Freshness
  3: Landmark,    // Issuing authority
  4: ShieldCheck, // Face match
  5: FileCheck,   // Digital signature
  6: MapPin,      // Address consistency
  7: QrCode,      // QR verification
};

export function ValidationProgress({ layers, isRunning }: ValidationProgressProps) {
  return (
    <div className="space-y-4">
      {Array.from({ length: 7 }).map((_, i) => {
        const layerIndex = i + 1;
        const result = layers.find(l => l.layer === layerIndex);
        const Icon = layerIcons[layerIndex] || Info;
        
        const isCurrent = isRunning && layers.length === i;
        const isPending = !result && !isCurrent;
        
        return (
          <div 
            key={layerIndex}
            className={`layer-row flex items-center gap-4 p-4 rounded-2xl border transition-all duration-500 ${
              result?.passed 
                ? 'bg-success/5 border-success/20' 
                : result?.passed === false
                ? 'bg-danger/5 border-danger/20'
                : isCurrent
                ? 'bg-saffron-50 border-saffron-200 shadow-sm scale-[1.02]'
                : 'bg-warmGray-50 border-warmGray-100 opacity-60'
            }`}
            style={{ animationDelay: `${i * 150}ms` }}
          >
            {/* Layer Number & Icon */}
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
              result?.passed 
                ? 'bg-success text-white' 
                : result?.passed === false
                ? 'bg-danger text-white'
                : isCurrent
                ? 'bg-saffron-500 text-white'
                : 'bg-warmGray-200 text-warmGray-500'
            }`}>
              <Icon className="w-5 h-5" />
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-warmGray-400 uppercase tracking-widest">Layer {layerIndex}</span>
                {isCurrent && <span className="w-1 h-1 rounded-full bg-saffron-500 animate-ping" />}
              </div>
              <h4 className="text-sm font-bold text-charcoal">
                {result?.name || `Layer ${layerIndex} Processing`}
              </h4>
              {result?.issues && result.issues.length > 0 && (
                <p className="text-xs text-danger mt-1 font-medium">{result.issues[0]}</p>
              )}
            </div>

            {/* Status Indicator */}
            <div className="flex items-center justify-center w-6 h-6">
              {result?.passed ? (
                <div className="bg-success text-white rounded-full p-1 animate-fade-in">
                  <Check className="w-3 h-3" strokeWidth={4} />
                </div>
              ) : result?.passed === false ? (
                <div className="bg-danger text-white rounded-full p-1 animate-fade-in">
                  <X className="w-3 h-3" strokeWidth={4} />
                </div>
              ) : isCurrent ? (
                <Loader2 className="w-4 h-4 text-saffron-500 animate-spin" />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
