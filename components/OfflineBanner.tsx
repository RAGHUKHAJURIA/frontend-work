'use client';

import React from 'react';
import { useOfflineMode } from '@/hooks/useOfflineMode';
import { useTranslation } from '@/context/TranslationContext';
import { WifiOff } from 'lucide-react';

export function OfflineBanner() {
  const { isOffline } = useOfflineMode();
  const { t } = useTranslation();

  if (!isOffline) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] bg-amber-100 border-b border-amber-200 py-2 px-4 shadow-sm animate-fade-in">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-amber-800 text-sm font-medium">
        <WifiOff className="w-4 h-4" />
        <span>{t('offline.banner')}</span>
      </div>
    </div>
  );
}
