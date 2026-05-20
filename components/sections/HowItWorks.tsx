'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { User, Search, CheckCircle, FileText, Activity } from 'lucide-react';

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Track the scroll progress of this specific section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"]
  });

  // Map the scroll progress (0 -> 1) to the dot's top position (0% -> 100%)
  const dotTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const steps = [
    {
      id: 1,
      title: "You tell us about yourself",
      description: "age, income, state, family. One form. Two minutes.",
      icon: User,
      mockup: (
        <div className="space-y-4">
          <div className="h-4 w-1/3 bg-white/10 rounded-full" />
          <div className="h-10 w-full bg-white/5 rounded-lg border border-white/10" />
          <div className="h-10 w-full bg-white/5 rounded-lg border border-white/10" />
          <div className="h-10 w-2/3 bg-[#E8693C] rounded-lg mt-4" />
        </div>
      )
    },
    {
      id: 2,
      title: "Nayanta matches you",
      description: "our orchestrator scans 447+ schemes across 28 ministries.",
      icon: Search,
      mockup: (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/10 flex items-center justify-between">
              <div className="space-y-2">
                <div className="h-3 w-32 bg-white/20 rounded-full" />
                <div className="h-2 w-24 bg-white/10 rounded-full" />
              </div>
              <div className="h-6 w-16 bg-[#E8693C]/20 text-[#E8693C] text-[10px] font-bold rounded-full flex items-center justify-center">98% Match</div>
            </div>
          ))}
        </div>
      )
    },
    {
      id: 3,
      title: "We verify your documents",
      description: "AI checks completeness before you submit.",
      icon: CheckCircle,
      mockup: (
        <div className="flex items-center gap-4">
          <div className="w-16 h-20 bg-white/10 rounded border border-white/20 flex items-center justify-center">
            <FileText className="text-white/40" />
          </div>
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 text-green-400 text-sm">
              <CheckCircle className="w-4 h-4" /> Valid Aadhar
            </div>
            <div className="flex items-center gap-2 text-green-400 text-sm">
              <CheckCircle className="w-4 h-4" /> Valid Income Cert
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "Forms fill themselves",
      description: "auto-populated across portals. No copy-paste.",
      icon: FileText,
      mockup: (
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="bg-[#E8693C] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">Auto-filling...</div>
          </div>
          <div className="space-y-4 opacity-30">
            <div className="h-8 w-full bg-white/10 rounded" />
            <div className="h-8 w-full bg-white/10 rounded" />
            <div className="h-8 w-full bg-white/10 rounded" />
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: "Track everything",
      description: "a single dashboard shows status across all applications.",
      icon: Activity,
      mockup: (
        <div className="space-y-4 relative">
          <div className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-white/10" />
          {['Submitted', 'Processing', 'Approved'].map((status, i) => (
            <div key={i} className="flex items-center gap-4 relative z-10">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${i === 2 ? 'bg-[#E8693C]' : 'bg-green-500'}`}>
                {i !== 2 && <CheckCircle className="w-4 h-4 text-white" />}
              </div>
              <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg flex-1">
                <span className="text-white/80 text-sm font-medium">{status}</span>
              </div>
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-white relative">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-sans text-[#1E1E2E] tracking-tight"
          >
            How Nayanta Works
          </motion.h2>
        </div>

        <div className="relative">
          {/* Central Timeline Line (Visible only on large screens) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gray-100 -translate-x-1/2" />
          
          {/* Animated Scrolling Dot */}
          <motion.div 
            className="hidden lg:block absolute left-1/2 w-3 h-3 rounded-full bg-[#E8693C] shadow-[0_0_12px_rgba(232,105,60,0.8)] -translate-x-1/2 z-10"
            style={{ top: dotTop, marginTop: '-6px' }}
          />

          <div className="space-y-16 lg:space-y-32 relative z-10">
            {steps.map((step, index) => (
              <div key={step.id} className={`flex flex-col lg:flex-row gap-12 lg:gap-24 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              
              {/* Text Side */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="flex-1 space-y-6"
              >
                <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center text-[#E8693C]">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold font-sans text-[#1E1E2E]">
                  {step.title}
                </h3>
                <p className="text-xl text-gray-500 leading-relaxed font-sans">
                  {step.description}
                </p>
              </motion.div>

              {/* Visual Side */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex-1 w-full"
              >
                <div className="bg-[#1E1E2E] rounded-3xl p-8 lg:p-12 shadow-2xl border border-gray-800 h-[300px] lg:h-[350px] flex flex-col justify-center relative overflow-hidden group hover:border-[#E8693C]/50 transition-colors duration-500">
                  {/* Subtle top glare */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  
                  {step.mockup}
                </div>
              </motion.div>

            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
