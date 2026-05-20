'use client';

import { useState, useEffect } from 'react';

export function useOfflineMode() {
  const [isOffline, setIsOffline] = useState(false);
  const [isCached, setIsCached] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    setIsOffline(!navigator.onLine);

    // Check SW cache
    if ('caches' in window) {
      caches.keys().then(keys => {
        setIsCached(keys.length > 0);
      });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return { isOffline, isCached };
}
