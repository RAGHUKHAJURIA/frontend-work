'use client';

import React, { useEffect, useRef } from 'react';
import { useTranslation } from '@/context/TranslationContext';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface ConsentModalProps {
  isOpen: boolean;
  onAgree: () => void;
}

export function ConsentModal({ isOpen, onAgree }: ConsentModalProps) {
  const { t } = useTranslation();
  const modalRef = useRef<HTMLDivElement>(null);

  // Focus trap
  useEffect(() => {
    if (isOpen) {
      const focusableElements = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements?.[0] as HTMLElement;
      const lastElement = focusableElements?.[focusableElements.length - 1] as HTMLElement;

      const handleTab = (e: KeyboardEvent) => {
        if (e.key === 'Tab') {
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              lastElement.focus();
              e.preventDefault();
            }
          } else {
            if (document.activeElement === lastElement) {
              firstElement.focus();
              e.preventDefault();
            }
          }
        }
      };

      window.addEventListener('keydown', handleTab);
      firstElement?.focus();
      return () => window.removeEventListener('keydown', handleTab);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 backdrop-blur-xl bg-charcoal/40 animate-fade-in">
      <div 
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consent-title"
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-fade-up"
      >
        <div className="p-8">
          <div className="w-16 h-16 bg-saffron-100 rounded-2xl flex items-center justify-center mb-6">
            <ShieldCheck className="w-8 h-8 text-saffron-600" />
          </div>
          
          <h2 id="consent-title" className="text-3xl font-display font-bold text-charcoal mb-4">
            {t('consent.title')}
          </h2>
          
          <div className="prose prose-slate text-charcoal/70 mb-8 leading-relaxed">
            <p>{t('consent.body')}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>We will securely store your academic certificates in encrypted cloud storage.</li>
              <li>Your financial data is used ONLY for eligibility matching.</li>
              <li>You can request data deletion at any time.</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onAgree}
              className="flex-1 bg-saffron-500 hover:bg-saffron-600 text-white font-bold py-4 px-6 rounded-2xl shadow-saffron transition-all active:scale-95 flex items-center justify-center gap-2 group"
            >
              {t('common.agree')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              className="flex-1 bg-warmGray-100 hover:bg-warmGray-200 text-charcoal font-semibold py-4 px-6 rounded-2xl transition-all"
            >
              {t('common.readMore')}
            </button>
          </div>
        </div>
        
        <div className="bg-warmGray-50 p-4 text-center border-t border-warmGray-100">
          <p className="text-[10px] text-warmGray-500 uppercase tracking-widest font-bold">
            DPDP Act Compliance • 256-bit Encryption
          </p>
        </div>
      </div>
    </div>
  );
}
