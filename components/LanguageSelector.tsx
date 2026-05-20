'use client';

import React from 'react';
import { useTranslation } from '@/context/TranslationContext';
import { Globe } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'kn', name: 'ಕನ್ನಡ' },
  { code: 'te', name: 'తెలుగు' },
  { code: 'ta', name: 'தமிழ்' },
] as const;

export function LanguageSelector() {
  const { language, setLanguage } = useTranslation();

  return (
    <div className="relative inline-block text-left group">
      <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-charcoal/80 hover:text-charcoal transition-colors bg-white/50 backdrop-blur-sm rounded-full border border-warmGray-200 shadow-sm">
        <Globe className="w-4 h-4 text-saffron-500" />
        <span>{languages.find(l => l.code === language)?.name}</span>
      </button>
      
      <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-xl bg-white shadow-card ring-1 ring-charcoal/5 focus:outline-none opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className="py-1">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code as any)}
              className={`flex w-full items-center px-4 py-2.5 text-sm transition-colors ${
                language === lang.code 
                  ? 'bg-saffron-50 text-saffron-700 font-semibold' 
                  : 'text-charcoal hover:bg-warmGray-100'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
