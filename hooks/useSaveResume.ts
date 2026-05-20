'use client';

import { useState, useEffect, useRef } from 'react';

export function useSaveResume<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [state, setState] = useState<T>(initial);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Restore on mount
  useEffect(() => {
    const saved = localStorage.getItem(`nayanta_resume_${key}`);
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse resumed state', e);
      }
    }
  }, [key]);

  // Debounced save
  const setAndSave = (val: React.SetStateAction<T>) => {
    setState((prevState) => {
      const nextState = val instanceof Function ? val(prevState) : val;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        localStorage.setItem(`nayanta_resume_${key}`, JSON.stringify(nextState));
      }, 500);
      return nextState;
    });
  };

  return [state, setAndSave as React.Dispatch<React.SetStateAction<T>>];
}
