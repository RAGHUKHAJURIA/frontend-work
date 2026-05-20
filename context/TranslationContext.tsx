'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'kn' | 'te' | 'ta';

interface TranslationMap {
  [key: string]: string;
}

const translations: Record<Language, TranslationMap> = {
  en: {
    'hero.title': 'From Zero\nTo Funded.',
    'hero.subtitle': "AI navigates India's scholarship system so students don't have to",
    'hero.cta.start': 'Start Your Journey →',
    'hero.cta.demo': 'Watch Demo',
    'nav.login': 'Login',
    'nav.profile': 'Profile',
    'nav.scholarships': 'Scholarships',
    'nav.documents': 'Documents',
    'nav.track': 'Track',
    'common.agree': 'I Agree',
    'common.readMore': 'Read More',
    'common.loading': 'Loading...',
    'consent.title': 'Data Privacy & DPDP Consent',
    'consent.body': 'Nayanta AI requires your consent to process your academic and financial data to find scholarships. We follow strictly DPDP Act guidelines.',
    'profile.title': 'Build Your Profile',
    'profile.step1': 'Personal',
    'profile.step2': 'Academic',
    'profile.step3': 'Financial',
    'profile.step4': 'Documents',
    'profile.step5': 'Review',
    'scholarships.title': 'Scholarships for You',
    'scholarships.available': 'available for you',
    'documents.health': 'Document Health Score',
    'offline.banner': "You're offline — showing cached data",
  },
  hi: {
    'hero.title': 'जीरो से\nफंडिंग तक।',
    'hero.subtitle': 'एआई भारत की छात्रवृत्ति प्रणाली को नेविगेट करता है ताकि छात्रों को न करना पड़े',
    'hero.cta.start': 'अपनी यात्रा शुरू करें →',
    'hero.cta.demo': 'डेमो देखें',
    // ... basic fallback for others to avoid key errors
  },
  kn: {
    'hero.title': 'ಶೂನ್ಯದಿಂದ\nಧನಸಹಾಯದವರೆಗೆ.',
    'hero.subtitle': 'ವಿದ್ಯಾರ್ಥಿಗಳು ಮಾಡಬೇಕಾಗಿಲ್ಲದಂತೆ AI ಭಾರತದ ವಿದ್ಯಾರ್ಥಿವೇತನ ವ್ಯವಸ್ಥೆಯನ್ನು ನ್ಯಾವಿಗೇಟ್ ಮಾಡುತ್ತದೆ',
    'hero.cta.start': 'ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿ →',
  },
  te: {
    'hero.title': 'సున్నా నుండి\nనిధుల వరకు.',
    'hero.subtitle': 'విద్యార్థులు చేయనవసరం లేకుండా AI భారతదేశ స్కాలర్‌షిప్ ವ್ಯವಸ್ಥೆಯನ್ನು నావిగేಟ್ చేస్తుంది',
    'hero.cta.start': 'మీ ప్రయాణాన్ని ప్రారంభించండి →',
  },
  ta: {
    'hero.title': 'பூஜ்ஜியத்திலிருந்து\nநிதி வரை.',
    'hero.subtitle': 'மாணவர்கள் செய்ய வேண்டிய அவசியமில்லாத வகையில் இந்திய உதவித்தொகை முறையை AI வழிநடத்துகிறது',
    'hero.cta.start': 'உங்கள் பயணத்தைத் தொடங்குங்கள் →',
  }
};

interface TranslationContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const TranslationContext = createContext<TranslationContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
});

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const cached = sessionStorage.getItem('nayanta_lang') as Language;
    if (cached && translations[cached]) {
      setLanguageState(cached);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    sessionStorage.setItem('nayanta_lang', lang);
    document.documentElement.lang = lang;
  };

  const t = (key: string) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  return useContext(TranslationContext);
}
