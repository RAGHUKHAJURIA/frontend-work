'use client';

import React from 'react';
import type { ScholarshipStack } from '@/types';
import { Layers, Info, CheckCircle2, TrendingUp, IndianRupee } from 'lucide-react';

interface StackOptimizerProps {
  stack: ScholarshipStack | null;
}

export function StackOptimizer({ stack }: StackOptimizerProps) {
  if (!stack) return (
    <div className="bg-warmGray-50 border border-dashed border-warmGray-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center opacity-60">
      <Layers className="w-12 h-12 text-warmGray-300 mb-4" />
      <p className="text-sm font-medium text-warmGray-500">Select scholarships to see your optimized stack</p>
    </div>
  );

  const maxValue = Math.max(...stack.schemes.map(s => s.annualAmount), 1);

  return (
    <div className="bg-white rounded-3xl border border-warmGray-200 p-6 shadow-sm sticky top-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-saffron-100 rounded-xl flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-saffron-600" />
        </div>
        <div>
          <h3 className="font-display font-bold text-charcoal">Stack Optimizer</h3>
          <p className="text-[10px] text-warmGray-400 font-bold uppercase tracking-widest">Maximizing your funding</p>
        </div>
      </div>

      <div className="bg-charcoal rounded-2xl p-5 mb-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-saffron-500/10 rounded-bl-[60px]" />
        <p className="text-[10px] font-bold text-warmGray-400 uppercase tracking-widest mb-1">Total Potential Value</p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-display font-bold text-saffron-400">₹{stack.totalValue.toLocaleString()}</span>
          <span className="text-xs text-warmGray-400">/ year</span>
        </div>
      </div>

      <div className="space-y-4">
        {stack.schemes.map((scheme, i) => (
          <div key={scheme.schemeId} className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-charcoal line-clamp-1 flex-1 pr-4">{i + 1}. {scheme.schemeName}</span>
              <span className="text-[10px] font-bold text-saffron-600 shrink-0">₹{scheme.annualAmount.toLocaleString()}</span>
            </div>
            <div className="h-2 w-full bg-warmGray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-saffron-500 rounded-full transition-all duration-1000"
                style={{ 
                  width: `${(scheme.annualAmount / maxValue) * 100}%`,
                  transitionDelay: `${i * 100}ms`
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-warmGray-100 space-y-4">
        <div className="flex items-start gap-3 p-3 bg-success/5 rounded-xl border border-success/10">
          <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
          <p className="text-[11px] text-success/80 font-medium">
            No conflicts detected. You are legally allowed to combine these <strong>{stack.schemes.length}</strong> scholarships.
          </p>
        </div>

        {stack.conflicts.length > 0 && (
          <div className="flex items-start gap-3 p-3 bg-danger/5 rounded-xl border border-danger/10">
            <Info className="w-4 h-4 text-danger shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-[11px] text-danger/80 font-bold uppercase tracking-tight">Conflicts Warning</p>
              <p className="text-[10px] text-danger/60 leading-tight">
                {stack.conflicts[0]}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
