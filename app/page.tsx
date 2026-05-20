'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { ConsentModal } from '@/components/ConsentModal';
import { useChatContext } from '@/hooks/useChatContext';
import { HeroSection } from '@/components/HeroSection';
import {
  Zap,
  ArrowRight,
  User,
  Brain,
  Lightbulb,
  Database,
  Users,
  AlertTriangle,
  MessageSquare,
} from 'lucide-react';

import { TheProblem } from '@/components/sections/TheProblem';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Features } from '@/components/sections/Features';
import { Stats } from '@/components/sections/Stats';
import { BuiltForBharat } from '@/components/sections/BuiltForBharat';
import { EarlyAccess } from '@/components/sections/EarlyAccess';

export default function LandingPage() {
  const { login, user } = useAuth();
  const [isConsentOpen, setIsConsentOpen] = useState(false);
  const router = useRouter();
  const { setPageContext } = useChatContext();

  useEffect(() => {
    setPageContext({ pageHint: 'User is viewing the main landing page. They might be a new user.' });
  }, [setPageContext]);

  const handleConsentAgree = async () => {
    setIsConsentOpen(false);
    await login();
    router.push('/profile');
  };

  return (
    <div className="min-h-screen">
      <ConsentModal isOpen={isConsentOpen} onAgree={handleConsentAgree} />

      {/* ── Dark Hero (navbar + headline + CTA + blobs) ── */}
      <HeroSection />

      {/* ── Orchestrator Diagram Section (light) ── */}
      <section className="bg-[#F5F7FA] pt-0 pb-24">
        <div className="max-w-[1300px] mx-auto px-6">
          <div className="relative w-full bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden text-left">
            {/* macOS Titlebar */}
            <div className="bg-[#f5f5f5] border-b border-gray-200 px-4 py-3 flex items-center">
              <div className="flex gap-2 w-1/3">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="w-1/3 flex justify-center">
                <div className="bg-white px-8 py-1 rounded text-[11px] text-gray-400 border border-gray-200 flex items-center gap-2 shadow-sm">
                  <Zap className="w-3 h-3 text-[#5B6EF5]" /> nayanta.ai
                </div>
              </div>
              <div className="w-1/3 flex justify-end gap-3 text-gray-400">
                <ArrowRight className="w-4 h-4 rotate-180" />
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Canvas Area */}
            <div className="bg-[#fafafa] py-24 relative overflow-hidden">
              <div className="flex justify-center items-center w-fit mx-auto">
                {/* Left side */}
                <div className="flex items-center">
                  <div className="bg-white border border-gray-200 rounded-full px-5 py-3 flex items-center gap-3 shadow-sm shrink-0">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <User className="w-4 h-4 text-orange-600" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">User Profile</span>
                  </div>
                  <div className="h-[2px] w-12 lg:w-16 bg-gradient-to-r from-orange-400 to-gray-700 shrink-0" />
                  <div className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[6px] border-l-gray-700 shrink-0" />
                </div>

                {/* Center block (Nayanta Orchestrator) */}
                <div className="bg-[#2A2B2F] text-white rounded-xl px-8 py-6 flex flex-col items-center gap-3 shadow-2xl border border-gray-800 shrink-0 z-10 w-[220px]">
                  <Brain className="w-10 h-10 text-white/90" />
                  <span className="font-bold text-sm text-center">Nayanta <br /> Orchestrator</span>
                </div>

                {/* Right side */}
                <div className="flex items-center">
                  <div className="relative w-16 lg:w-24 h-[340px] shrink-0">
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 340">
                      <path d="M 0 170 C 50 170, 50 20, 100 20"  fill="none" stroke="#3b82f6" strokeWidth="2.5" />
                      <path d="M 0 170 C 50 170, 50 95, 100 95"  fill="none" stroke="#eab308" strokeWidth="2.5" />
                      <path d="M 0 170 L 100 170"                 fill="none" stroke="#22c55e" strokeWidth="2.5" />
                      <path d="M 0 170 C 50 170, 50 245, 100 245" fill="none" stroke="#ef4444" strokeWidth="2.5" />
                      <path d="M 0 170 C 50 170, 50 320, 100 320" fill="none" stroke="#991b1b" strokeWidth="2.5" />
                    </svg>
                  </div>

                  <div className="flex flex-col justify-between h-[340px] shrink-0">
                    <Node icon={Lightbulb}      color="text-blue-500"   text="Match Schemes" />
                    <Node icon={Database}       color="text-yellow-500" text="Verify Documents" />
                    <div className="flex items-center">
                      <Node icon={MessageSquare} color="text-green-500" text="Auto-Fill Forms" />
                      <div className="flex items-center ml-2 shrink-0">
                        <div className="h-[2px] w-6 bg-gray-300 shrink-0" />
                        <div className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[6px] border-l-gray-300 shrink-0" />
                        <div className="ml-1 w-44 bg-white border border-gray-200 p-3 rounded-xl shadow-sm text-[11px] text-gray-500 leading-relaxed shrink-0">
                          Visually track how your applications progress across portals.
                        </div>
                      </div>
                    </div>
                    <Node icon={Users}          color="text-red-500"    text="Family & Parity" />
                    <Node icon={AlertTriangle}   color="text-red-800"   text="File Grievances" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Storytelling Sections ── */}
      <TheProblem />
      <HowItWorks />
      <Features />
      <Stats />
      <BuiltForBharat />
      <EarlyAccess />
      
    </div>
  );
}

function Node({ icon: Icon, color, text }: { icon: any; color: string; text: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-full px-4 lg:px-5 py-2 lg:py-2.5 flex items-center gap-2 lg:gap-3 shadow-sm h-10 lg:h-11 w-40 lg:w-48 shrink-0">
      <Icon className={`w-4 h-4 ${color}`} />
      <span className="text-xs font-semibold text-gray-800">{text}</span>
    </div>
  );
}
