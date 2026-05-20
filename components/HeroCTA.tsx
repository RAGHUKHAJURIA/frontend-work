'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function HeroCTA() {
  const [email, setEmail] = useState('');
  const router = useRouter();

  return (
    <div className="flex items-center gap-3 mt-10 justify-center flex-wrap">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email address"
        className="px-6 py-3.5 rounded-full bg-white border border-gray-200
          text-charcoal placeholder:text-gray-400 text-sm font-sans font-medium w-72
          focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500
          transition-all shadow-sm"
      />
      <button
        onClick={() => router.push('/profile')}
        className="px-8 py-3.5 rounded-full font-sans font-bold
          text-white text-sm relative overflow-hidden group
          bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600
          shadow-md hover:shadow-lg
          hover:scale-[1.03] active:scale-[0.98]
          transition-all duration-300 flex items-center gap-2"
      >
        <span className="relative z-10 flex items-center gap-2">
          Start Your Journey
          <span className="group-hover:translate-x-1 transition-transform inline-block">
            <ArrowRight className="w-4 h-4" />
          </span>
        </span>
      </button>
    </div>
  );
}
