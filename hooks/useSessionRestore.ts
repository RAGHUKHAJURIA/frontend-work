import { useState, useEffect } from 'react';
import { fetchChatHistory } from '../lib/api';

export function useSessionRestore(userId: string) {
  const [sessionId, setSessionId] = useState<string>('');
  const [isRestored, setIsRestored] = useState(false);

  useEffect(() => {
    // Check local storage for existing session
    const storedSession = localStorage.getItem(`nayanta_session_${userId}`);
    
    if (storedSession) {
      setSessionId(storedSession);
    } else {
      // Create new session
      const newSessionId = `sess_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem(`nayanta_session_${userId}`, newSessionId);
      setSessionId(newSessionId);
    }
    
    setIsRestored(true);
  }, [userId]);

  return { sessionId, isRestored };
}
