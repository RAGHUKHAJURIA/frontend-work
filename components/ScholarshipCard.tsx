'use client';

import React from 'react';
import type { MatchedScholarship } from '@/types';
import { useTranslation } from '@/context/TranslationContext';
import { TrendingUp, AlertTriangle, Calendar, IndianRupee, ArrowRight } from 'lucide-react';

interface ScholarshipCardProps {
  scholarship: MatchedScholarship;
  onApply: () => void;
}

export function ScholarshipCard({ scholarship, onApply }: ScholarshipCardProps) {
  const { t } = useTranslation();
  
  const scoreColor = scholarship.matchScore > 80 
    ? 'text-success' 
    : scholarship.matchScore > 60 
    ? 'text-saffron-500' 
    : 'text-danger';

  const ringColor = scholarship.matchScore > 80 
    ? 'stroke-success' 
    : scholarship.matchScore > 60 
    ? 'stroke-saffron-500' 
    : 'stroke-danger';

  const dashOffset = 283 - (283 * scholarship.matchScore) / 100;

  return (
    <div className="group bg-white rounded-3xl border border-warmGray-200 p-6 shadow-sm hover:shadow-card-hover transition-all duration-300 relative overflow-hidden flex flex-col h-full">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-warmGray-50 rounded-bl-[100px] -z-10 group-hover:bg-saffron-50 transition-colors" />

      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 pr-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-warmGray-100 text-warmGray-600 text-[10px] font-bold uppercase rounded tracking-wider">
              Central Scheme
            </span>
            {scholarship.quotaUrgency === 'high' && (
              <span className="flex items-center gap-1 text-danger text-[10px] font-bold uppercase animate-pulse">
                <AlertTriangle className="w-3 h-3" />
                Urgent
              </span>
            )}
          </div>
          <h3 className="text-xl font-display font-bold text-charcoal leading-tight">
            {scholarship.schemeName}
          </h3>
        </div>

        {/* Score Ring */}
        <div className="relative w-16 h-16 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="transparent"
              stroke="currentColor"
              strokeWidth="4"
              className="text-warmGray-100"
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="transparent"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray="175.9"
              style={{ 
                strokeDashoffset: 175.9 - (175.9 * scholarship.matchScore) / 100,
                transition: 'stroke-dashoffset 1s ease-out'
              }}
              className={ringColor}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-sm font-bold ${scoreColor}`}>{scholarship.matchScore}%</span>
            <span className="text-[7px] uppercase font-bold text-warmGray-400">Match</span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-4 mb-6 flex-1">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <IndianRupee className="w-4 h-4 text-saffron-600" />
            <span className="text-lg font-bold text-charcoal">₹{scholarship.annualAmount.toLocaleString()}</span>
          </div>
          <div className="h-4 w-px bg-warmGray-200" />
          <div className="flex items-center gap-1.5 text-warmGray-500">
            <Calendar className="w-4 h-4" />
            <span className="text-xs font-medium">Ends Oct 30</span>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] font-bold text-warmGray-400 uppercase tracking-widest">Why you match:</p>
          <div className="flex flex-wrap gap-2">
            {scholarship.eligibilityReasons.slice(0, 3).map((reason, i) => (
              <span key={i} className="px-3 py-1 bg-success/10 text-success text-[10px] font-semibold rounded-full border border-success/20">
                {reason}
              </span>
            ))}
            {scholarship.eligibilityReasons.length > 3 && (
              <span className="px-3 py-1 bg-warmGray-100 text-warmGray-500 text-[10px] font-semibold rounded-full">
                +{scholarship.eligibilityReasons.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Success Probability */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-tight">
            <span className="text-warmGray-400">Success Probability</span>
            <span className={scoreColor}>{scholarship.successProbability}%</span>
          </div>
          <div className="h-1 w-full bg-warmGray-100 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${scholarship.successProbability > 70 ? 'bg-success' : 'bg-saffron-500'}`}
              style={{ width: `${scholarship.successProbability}%` }}
            />
          </div>
        </div>
      </div>

      {/* Action */}
      <button
        onClick={onApply}
        className="w-full bg-warmGray-50 group-hover:bg-saffron-500 group-hover:text-white text-charcoal font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 group-hover:shadow-saffron"
      >
        Apply Now
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Scam Warning if needed (mocked logic) */}
      {scholarship.requiresGeminiEvaluation && (
        <div className="absolute top-0 left-0 w-full bg-sky/10 border-b border-sky/20 py-1 text-center">
          <span className="text-[8px] font-bold text-sky uppercase tracking-widest">Enhanced AI Verification Active</span>
        </div>
      )}
    </div>
  );
}
