'use client';

import { motion } from 'framer-motion';

export function BuiltForBharat() {
  const languages = [
    "Hindi", "Tamil", "Telugu", "Kannada", "Bengali", 
    "Marathi", "Odia", "Gujarati", "Punjabi", "Malayalam"
  ];

  // Double the array for seamless infinite scroll
  const scrollItems = [...languages, ...languages];

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1E1E2E] leading-[1.2] max-w-4xl mx-auto">
            "Most welfare tech is built for people who don't need welfare. <span className="text-[#E8693C] italic">Nayanta is built for everyone else.</span>"
          </h2>
        </motion.div>
      </div>

      {/* Marquee Strip */}
      <div className="w-full relative overflow-hidden flex bg-[#F0F2F5] py-8 border-y border-gray-200">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-white to-transparent z-10" />
        
        <div 
          className="flex gap-4 md:gap-8 items-center w-max"
          style={{
            animation: "marquee 30s linear infinite",
          }}
        >
          {scrollItems.map((lang, idx) => (
            <div 
              key={idx} 
              className="px-6 py-3 bg-white border border-gray-200 rounded-full shadow-sm text-gray-600 font-sans font-medium text-lg shrink-0"
            >
              {lang}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
