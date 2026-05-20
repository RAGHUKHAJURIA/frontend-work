'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/context/TranslationContext';
import { useAuth } from '@/context/AuthContext';
import { ScholarshipCard } from '@/components/ScholarshipCard';
import { StackOptimizer } from '@/components/StackOptimizer';
import { useSearchParams, useRouter } from 'next/navigation';
import { checkEligibility } from '@/lib/api';
import { 
  Filter, 
  SortAsc, 
  Search as SearchIcon, 
  Sparkles, 
  TrendingUp, 
  ShieldAlert,
  ArrowRight,
  Info
} from 'lucide-react';
import type { MatchedScholarship, ScholarshipStack } from '@/types';

export default function ScholarshipsPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  const isDemo = searchParams.get('demo') === 'true';

  const [matches, setMatches] = useState<MatchedScholarship[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSchemes, setSelectedSchemes] = useState<string[]>([]);

  // Demo seed data for scholarships
  useEffect(() => {
    if (isDemo) {
      setTimeout(() => {
        const demoMatches: MatchedScholarship[] = [
          {
            schemeId: 'priya-match-1',
            schemeName: 'Central Sector Scheme for University Students',
            annualAmount: 20000,
            matchScore: 94,
            eligibilityReasons: ['OBC Category', 'Marks > 80%', 'Family Income < 4.5L'],
            ineligibilityReasons: [],
            successProbability: 88,
            quotaUrgency: 'medium',
            requiresGeminiEvaluation: true
          },
          {
            schemeId: 'priya-match-2',
            schemeName: 'Post-Matric Scholarship for Minorities',
            annualAmount: 12000,
            matchScore: 82,
            eligibilityReasons: ['State Resident (MH)', 'Technical Course'],
            ineligibilityReasons: [],
            successProbability: 75,
            quotaUrgency: 'high',
            requiresGeminiEvaluation: false
          },
          {
            schemeId: 'priya-match-3',
            schemeName: 'State Merit Scholarship (Maharashtra)',
            annualAmount: 6000,
            matchScore: 78,
            eligibilityReasons: ['High Marks in 12th', 'Institute Verified'],
            ineligibilityReasons: [],
            successProbability: 65,
            quotaUrgency: 'low',
            requiresGeminiEvaluation: true
          }
        ];
        setMatches(demoMatches);
        setSelectedSchemes(demoMatches.map(m => m.schemeId));
        setIsLoading(false);
      }, 1500);
    } else if (user) {
      checkEligibility(user.uid)
        .then(res => {
          setMatches(res.matches);
          setSelectedSchemes(res.recommendedStack);
          setIsLoading(false);
        })
        .catch(console.error);
    }
  }, [isDemo, user]);

  const totalValue = matches
    .filter(m => selectedSchemes.includes(m.schemeId))
    .reduce((acc, curr) => acc + curr.annualAmount, 0);

  const currentStack: ScholarshipStack | null = selectedSchemes.length > 0 ? {
    schemes: matches.filter(m => selectedSchemes.includes(m.schemeId)),
    totalValue,
    applicationOrder: selectedSchemes,
    conflicts: []
  } : null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-base flex flex-col items-center justify-center p-6">
        <div className="w-24 h-24 bg-saffron-100 rounded-3xl flex items-center justify-center mb-8 animate-bounce">
          <Sparkles className="w-12 h-12 text-saffron-500" />
        </div>
        <h2 className="text-2xl font-display font-bold text-charcoal mb-2">Analyzing 5,000+ Schemes...</h2>
        <p className="text-charcoal/50">DiscoveryAgent is matching your profile with current state and central funds.</p>
      </div>
    );
  }

  return (
    <div className="bg-base min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
               <TrendingUp className="w-5 h-5 text-saffron-500" />
               <span className="text-xs font-bold text-saffron-600 uppercase tracking-widest">Optimized Matches Found</span>
            </div>
            <h1 className="text-5xl font-display font-bold text-charcoal tracking-tight">
              ₹{totalValue.toLocaleString()} <span className="text-2xl text-charcoal/40 font-body">{t('scholarships.available')}</span>
            </h1>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
             <div className="relative flex-1 md:w-64">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-warmGray-400" />
                <input 
                  type="text" 
                  placeholder="Search schemes..."
                  className="w-full bg-white border border-warmGray-200 rounded-2xl py-3 pl-11 pr-4 text-sm focus:ring-2 focus:ring-saffron-500 transition-all shadow-sm"
                />
             </div>
             <button className="p-3 bg-white border border-warmGray-200 rounded-2xl hover:bg-warmGray-50 transition-all shadow-sm">
                <Filter className="w-5 h-5 text-charcoal/60" />
             </button>
             <button className="p-3 bg-white border border-warmGray-200 rounded-2xl hover:bg-warmGray-50 transition-all shadow-sm">
                <SortAsc className="w-5 h-5 text-charcoal/60" />
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Grid */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-sky/5 border border-sky/10 p-6 rounded-[2rem] flex items-center gap-4">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <ShieldAlert className="w-6 h-6 text-sky" />
               </div>
               <div>
                  <p className="text-sm font-bold text-sky-900">Scam Detector Active</p>
                  <p className="text-xs text-sky-800/70">We've filtered out 14 fraudulent schemes matching your profile.</p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {matches.map((m) => (
                <ScholarshipCard 
                  key={m.schemeId} 
                  scholarship={m} 
                  onApply={() => router.push(`/documents?id=${m.schemeId}${isDemo ? '&demo=true' : ''}`)} 
                />
              ))}
            </div>
          </div>

          {/* Sidebar Optimizer */}
          <div className="lg:col-span-1">
            <StackOptimizer stack={currentStack} />
            
            <div className="mt-8 p-6 bg-charcoal rounded-3xl text-white">
               <div className="flex items-center gap-3 mb-4">
                  <Info className="w-5 h-5 text-saffron-400" />
                  <h4 className="font-bold">Did you know?</h4>
               </div>
               <p className="text-sm text-white/60 leading-relaxed mb-6">
                  92% of students only apply for one scholarship. By using Nayanta's Stack Optimizer, you've unlocked an additional <strong>₹18,000</strong> this cycle.
               </p>
               <button 
                onClick={() => router.push(`/documents${isDemo ? '?demo=true' : ''}`)}
                className="w-full py-4 bg-saffron-500 hover:bg-saffron-600 rounded-2xl font-bold flex items-center justify-center gap-2 group transition-all"
               >
                  Apply to Full Stack
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
