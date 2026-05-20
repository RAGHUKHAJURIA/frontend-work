'use client';

import { useState, useEffect } from 'react';
import { Zap, ArrowRight, Home } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { LanguageSelector } from '@/components/LanguageSelector';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { user, login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'top-2' : 'top-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-8">
        
        {/* Left: Logo */}
        <div className="flex-1 flex items-center gap-2 min-w-max">
          <div className="bg-orange-500 p-1.5 rounded-lg shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-sans font-bold text-charcoal text-xl tracking-tight">Nayanta.</span>
        </div>

        {/* Center: Glass Pill for Links */}
        <div className={`hidden xl:flex shrink-0 items-center gap-8 px-8 py-3.5 rounded-full transition-all duration-500 ${
          scrolled 
            ? 'bg-white/50 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.08)]' 
            : 'bg-white/20 backdrop-blur-lg border border-white/40 shadow-sm'
        }`}>
          <a href="#" className="flex items-center gap-2 text-charcoal font-sans font-semibold text-sm">
            <Home className="w-4 h-4 text-orange-500" /> Home
          </a>
          {['Platform', 'Use Cases', 'Solutions', 'Pricing', 'Docs'].map((item) => (
            <a key={item} href="#" className="text-gray-600 hover:text-charcoal transition-colors text-sm font-sans font-medium">
              {item}
              {item === 'Solutions' && (
                <span className="ml-2 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-orange-100 text-orange-700 rounded-full">NEW</span>
              )}
            </a>
          ))}
        </div>

        {/* Right: CTA & Language */}
        <div className="flex-1 flex items-center justify-end gap-5 min-w-max">
          <div className="hidden md:block">
            <LanguageSelector />
          </div>
          {user ? (
            <button onClick={() => router.push('/profile')} className="hidden sm:block text-gray-600 hover:text-charcoal text-sm font-sans font-medium transition-colors">
              Dashboard
            </button>
          ) : (
            <button onClick={login} className="hidden sm:block text-gray-600 hover:text-charcoal text-sm font-sans font-medium transition-colors">
              Login
            </button>
          )}
          <button
            onClick={() => router.push('/profile')}
            className="pl-5 pr-2 py-1.5 rounded-full text-white text-sm font-sans font-semibold bg-gradient-to-r from-orange-500 to-amber-500 hover:scale-[1.02] transition-transform shadow-md flex items-center gap-3 shrink-0"
          >
            Get Started 
            <div className="bg-white/20 rounded-full p-1.5">
              <ArrowRight className="w-4 h-4 text-white" />
            </div>
          </button>
        </div>

      </div>
    </nav>
  );
}
