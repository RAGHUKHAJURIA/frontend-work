'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';

function Counter({ from, to, prefix = '', suffix = '' }: { from: number; to: number; prefix?: string; suffix?: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView && nodeRef.current) {
      animate(from, to, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            // Add commas for thousands if needed
            const formattedValue = value >= 1000 ? Math.round(value).toLocaleString() : Math.round(value);
            nodeRef.current.textContent = `${prefix}${formattedValue}${suffix}`;
          }
        }
      });
    }
  }, [inView, from, to, prefix, suffix]);

  return <span ref={nodeRef}>{prefix}{from}{suffix}</span>;
}

export function Stats() {
  const stats = [
    { id: 1, value: 447, suffix: '+', label: "Central government schemes" },
    { id: 2, value: 28, label: "Ministries covered" },
    { id: 3, value: 800, suffix: 'M+', label: "Potentially eligible citizens" },
    { id: 4, value: 0, prefix: '₹', label: "Cost to citizens" }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#1E1E2E] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-[#E8693C]/10 blur-[120px] pointer-events-none" aria-hidden />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center mb-16 md:mb-24">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="space-y-3"
            >
              <div className="text-5xl md:text-6xl lg:text-7xl font-bold font-sans text-white tracking-tighter">
                <Counter from={0} to={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="text-gray-400 font-sans text-sm md:text-base font-medium max-w-[160px] mx-auto leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-2xl md:text-3xl font-bold font-sans text-[#E8693C]">
            Nayanta is free, forever, for every Indian.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
