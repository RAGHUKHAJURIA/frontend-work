'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue, useSpring } from 'framer-motion';
import { Lightbulb, Database, MessageSquare, Users, AlertTriangle, Activity, CheckCircle, Clock } from 'lucide-react';

function FeatureCard({ index, pIndex, feature }: { index: number, pIndex: MotionValue<number>, feature: any }) {
  // distance from the currently active index
  const distance = useTransform(pIndex, (v) => Math.abs(index - v));

  // Math mappings for the Flexbox stacked effect.
  // We strictly animate height. Flexbox natively handles pushing elements 
  // away, mathematically guaranteeing they never overlap or clip.
  const scale = useTransform(distance, [0, 1], [1, 0.9]);
  const opacity = useTransform(distance, [0, 1], [1, 0.4]);
  const height = useTransform(distance, [0, 1], ["420px", "88px"]);
  
  // Crossfade interior content fast so it vanishes cleanly while squishing
  const expandedOpacity = useTransform(distance, [0, 0.5], [1, 0]);
  const pillTagOpacity = useTransform(distance, [0, 0.5, 1], [0, 0, 1]);

  return (
    <motion.div
      style={{ scale, opacity, height }}
      className="w-[90vw] max-w-[700px] bg-[#151518] rounded-[32px] border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col justify-start px-6 lg:px-10 py-6 origin-center shrink-0"
    >
      {/* Header (always visible, acts as the pill when collapsed) */}
      <div className="flex items-center justify-between w-full shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#E8693C]/10 text-[#E8693C]">
            <feature.icon className="w-5 h-5" />
          </div>
          <h3 className="text-xl lg:text-2xl font-bold font-sans text-white/90 m-0">
            {feature.title}
          </h3>
        </div>
        
        {/* Subtle Tag shown only when collapsed into a pill */}
        <motion.div style={{ opacity: pillTagOpacity }} className="text-gray-500 text-sm font-medium">
          {feature.tagline}
        </motion.div>
      </div>

      {/* Expanded Details (Fades in when center) */}
      <motion.div style={{ opacity: expandedOpacity }} className="mt-8 flex flex-col gap-6 w-full">
        
        {/* Rich Mock Content dynamically injected */}
        {feature.mockContent}
      </motion.div>
    </motion.div>
  );
}

export function Features() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Track scroll over the artificially tall section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Create a "plateaued" raw index that pauses heavily at each integer (0, 1, 2, 3, 4, 5)
  const pIndexRaw = useTransform(
    scrollYProgress, 
    [0, 0.05, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 0.95, 1],
    [0,    0,    1,    1,    2,    2,    3,    3,    4,    4,    5, 5]
  );

  // Apply spring physics for buttery smooth, momentum-based transitions
  const pIndex = useSpring(pIndexRaw, { stiffness: 150, damping: 25, restDelta: 0.001 });

  // Dynamically shift the right-side container to keep the active card centered
  const containerY = useTransform(pIndex, [0, 1, 2, 3, 4, 5], [280, 168, 56, -56, -168, -280]);

  const features = [
    {
      id: 1,
      title: "Match Schemes",
      tagline: "447+ schemes",
      description: "Personalised eligibility across health, housing, education, and agriculture based on your exact profile data.",
      icon: Lightbulb,
      mockContent: (
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-gray-400">Health Schemes</span>
              <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">98% Match</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="bg-[#E8693C] h-2 rounded-full" style={{ width: '98%' }} />
            </div>
          </div>
          <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-gray-400">Housing Grants</span>
              <span className="text-xs font-bold text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded">85% Match</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="bg-amber-500 h-2 rounded-full" style={{ width: '85%' }} />
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "Verify Documents",
      tagline: "AI Scanning",
      description: "Our vision AI acts as a checklist, catching missing signatures or blurry fields before bureaucratic rejection.",
      icon: Database,
      mockContent: (
        <div className="flex gap-4 items-center bg-white/5 p-4 rounded-2xl border border-white/5">
          <div className="w-16 h-20 bg-white/10 rounded flex items-center justify-center shrink-0">
            <CheckCircle className="text-green-400 w-8 h-8" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-white/80">Aadhar Card.pdf</span>
              <span className="text-green-400 text-xs">Verified</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/80">Income_Cert.jpg</span>
              <span className="text-green-400 text-xs">Verified</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Auto-Fill Forms",
      tagline: "1-Click Submit",
      description: "You fill one unified profile. Our orchestrator maps it into infinite, disconnected government portal forms instantly.",
      icon: MessageSquare,
      mockContent: (
        <div className="space-y-3">
          <div className="h-10 w-full bg-[#E8693C]/20 border border-[#E8693C]/50 rounded-lg flex items-center px-4 text-[#E8693C] text-sm">
            ✓ Auto-filled: Applicant Name
          </div>
          <div className="h-10 w-full bg-[#E8693C]/20 border border-[#E8693C]/50 rounded-lg flex items-center px-4 text-[#E8693C] text-sm">
            ✓ Auto-filled: Annual Income
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "Family & Parity",
      tagline: "Group Coverage",
      description: "Schemes often apply to households. Get coverage for your spouse, children, and parents orchestrated in one view.",
      icon: Users,
      mockContent: (
        <div className="flex items-center justify-between bg-white/5 p-5 rounded-2xl border border-white/5">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-white/10 mx-auto mb-2 flex items-center justify-center"><UserIcon /></div>
            <span className="text-xs text-gray-400">Primary</span>
          </div>
          <div className="flex-1 border-t border-dashed border-white/20 mx-4" />
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-white/10 mx-auto mb-2 flex items-center justify-center"><UserIcon /></div>
            <span className="text-xs text-gray-400">Spouse</span>
          </div>
          <div className="flex-1 border-t border-dashed border-white/20 mx-4" />
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-white/10 mx-auto mb-2 flex items-center justify-center"><UserIcon /></div>
            <span className="text-xs text-gray-400">Child</span>
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: "File Grievances",
      tagline: "Direct Escalation",
      description: "If an application stalls beyond the legal timeline, Nayanta auto-drafts and escalates grievances to the nodal officer.",
      icon: AlertTriangle,
      mockContent: (
        <div className="bg-red-500/10 border border-red-500/20 p-5 rounded-2xl flex items-start gap-4">
          <AlertTriangle className="text-red-400 shrink-0 mt-1" />
          <div>
            <h4 className="text-red-400 font-bold mb-1">Stall Detected (30+ Days)</h4>
            <p className="text-sm text-red-200/70">Auto-drafting CPGRAMS escalation letter to Ministry Nodal Officer.</p>
          </div>
        </div>
      )
    },
    {
      id: 6,
      title: "Track Progress",
      tagline: "Visual Pipeline",
      description: "Say goodbye to scattered reference IDs. See the exact status of every application on a single visual dashboard.",
      icon: Activity,
      mockContent: (
        <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/5 relative">
          <div className="absolute top-1/2 left-8 right-8 h-1 bg-white/10 -translate-y-1/2" />
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center"><CheckCircle className="w-4 h-4 text-white" /></div>
            <span className="text-xs text-gray-400">Submitted</span>
          </div>
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center"><CheckCircle className="w-4 h-4 text-white" /></div>
            <span className="text-xs text-gray-400">Verified</span>
          </div>
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#E8693C] shadow-[0_0_10px_#E8693C]" />
            <span className="text-xs text-white font-bold">Approved</span>
          </div>
        </div>
      )
    }
  ];

  return (
    // Tall section to allow deep scrolling
    <section ref={containerRef} className="bg-[#F0F2F5] relative w-full h-[600vh]">
      
      {/* Sticky container pins the interface to the screen */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Split Screen Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full max-w-7xl mx-auto px-6">
          
          {/* Left Column: Dynamic Sticky Context */}
          <div className="flex flex-col justify-center h-full pt-16 lg:pt-0 lg:pr-12">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold font-sans text-[#1E1E2E] tracking-tight mb-4">
                What We Cover
              </h2>
              <p className="text-xl text-gray-500 font-sans">
                End-to-end automation for every step of the journey.
              </p>
            </div>
            
            {/* Dynamic Text Stack - crossfades based on active index */}
            <div className="relative w-full h-[200px]">
              {features.map((feature, index) => {
                const distance = useTransform(pIndex, (v) => Math.abs(index - v));
                const textOpacity = useTransform(distance, [0, 0.5], [1, 0]);
                const textY = useTransform(distance, [0, 0.5], [0, 20]);
                
                return (
                  <motion.div 
                    key={`text-${feature.id}`} 
                    style={{ opacity: textOpacity, y: textY }} 
                    className="absolute top-0 left-0"
                  >
                    <h3 className="text-3xl font-bold font-sans text-[#E8693C] mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-xl text-gray-600 font-sans leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Rolodex Stack */}
          <div className="relative w-full flex-1 flex items-center justify-center pointer-events-none lg:pl-12">
            <motion.div 
              style={{ y: containerY }}
              className="flex flex-col gap-6 items-center w-full"
            >
              {features.map((feature, index) => (
                <FeatureCard 
                  key={feature.id} 
                  index={index} 
                  pIndex={pIndex} 
                  feature={feature} 
                />
              ))}
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

function UserIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}
