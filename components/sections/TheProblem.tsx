'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

function ScrollRevealText({ text, sectionRef }: { text: string, sectionRef: React.RefObject<HTMLElement | null> }) {
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const textEl = textRef.current;
    if (!section || !textEl) return;

    const onScroll = () => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const sectionHeight = section.offsetHeight;
      const viewportHeight = window.innerHeight;

      const scrollStart = sectionTop;
      const scrollEnd = sectionTop + sectionHeight - viewportHeight;

      let progress = (window.scrollY - scrollStart) / (scrollEnd - scrollStart);
      progress = Math.min(1, Math.max(0, progress));

      const bgPos = 100 - progress * 100;
      textEl.style.backgroundPosition = `${bgPos}% 0`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Run once on load to set initial state
    onScroll();
    
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionRef]);

  return (
    <h2 
      ref={textRef} 
      className="text-5xl md:text-6xl lg:text-[72px] font-bold font-sans leading-[1.1] tracking-tight"
      style={{
        color: 'transparent',
        background: 'linear-gradient(to right, #1E1E2E 50%, #d1d5db 50%)',
        backgroundSize: '200% 100%',
        backgroundPosition: '100% 0',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
      }}
    >
      {text}
    </h2>
  );
}

export function TheProblem() {
  const containerRef = useRef<HTMLElement>(null);

  const painPoints = [
    {
      id: 1,
      text: "447+ central schemes. No single place to find them.",
    },
    {
      id: 2,
      text: "Wrong documents = rejected applications.",
    },
    {
      id: 3,
      text: "Portals in English. Citizens who speak Hindi, Tamil, Telugu.",
    }
  ];

  return (
    // The section is artificially tall to create a long scroll duration
    <section ref={containerRef} className="bg-[#fafafa] relative w-full h-[250vh]">
      
      {/* Sticky Container: Everything inside here stays pinned to the screen */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        <div className="max-w-[1300px] w-full mx-auto px-6 flex flex-col lg:flex-row gap-16 lg:gap-32 items-center">
          
          {/* Left: Text with Scroll Reveal */}
          <div className="lg:w-1/2">
            <ScrollRevealText 
              text="1 in 3 eligible Indians never claims a scheme they qualify for." 
              sectionRef={containerRef} 
            />
          </div>

          {/* Right: Static Cards (Grouped together like before) */}
          <div className="lg:w-1/2 flex flex-col gap-6 w-full">
            {painPoints.map((point, index) => (
              <motion.div
                key={point.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-[#151518] rounded-[32px] p-8 lg:p-10 shadow-2xl border border-white/[0.08] relative overflow-hidden group"
              >
                {/* Subtle top glare */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Elegant left accent */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-gradient-to-b from-[#E8693C] to-amber-500 rounded-r-full shadow-[0_0_15px_rgba(232,105,60,0.5)]" />
                
                <p className="text-white/90 text-xl lg:text-2xl font-sans font-medium leading-relaxed pl-4">
                  {point.text}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
