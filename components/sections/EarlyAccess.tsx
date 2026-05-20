'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function EarlyAccess() {
  return (
    <section className="py-24 md:py-32 bg-[#F0F2F5] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#1E1E2E] rounded-3xl p-10 md:p-16 shadow-2xl text-center relative overflow-hidden"
        >
          {/* Subtle Glow inside card */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#E8693C]/15 blur-[100px] pointer-events-none" />

          <h2 className="text-4xl md:text-5xl font-bold font-sans text-white mb-6 relative z-10">
            Be among the first to use Nayanta.
          </h2>
          <p className="text-xl text-gray-400 font-sans mb-12 max-w-2xl mx-auto relative z-10">
            We're onboarding citizens, NGOs, and CSC operators in early 2025.
          </p>

          <form className="max-w-md mx-auto space-y-4 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 bg-white/10 border border-white/20 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-[#E8693C] focus:ring-1 focus:ring-[#E8693C] transition-colors placeholder:text-gray-500 font-sans"
                required
              />
              <button 
                type="submit"
                className="bg-[#E8693C] hover:bg-[#d65f35] text-white px-8 py-4 rounded-xl font-semibold font-sans flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-lg shadow-[#E8693C]/20"
              >
                Join Waitlist <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="pt-4">
              <button 
                type="button"
                className="w-full sm:w-auto px-8 py-3 rounded-xl border border-white/20 text-white hover:bg-white/5 font-sans font-semibold transition-colors"
              >
                For Organisations
              </button>
            </div>
          </form>

        </motion.div>
      </div>
    </section>
  );
}
