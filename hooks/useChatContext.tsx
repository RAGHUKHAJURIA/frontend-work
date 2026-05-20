'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface PageChatContextState {
  pageHint: string;
  activeSchemeId?: string;
  applicationId?: string;
  documentUploadMode?: boolean;
  quickReplySuggestions?: string[];
}

interface ChatContextType {
  context: PageChatContextState;
  setPageContext: (ctx: Partial<PageChatContextState>) => void;
  isChatOpen: boolean;
  setIsChatOpen: (isOpen: boolean) => void;
}

const defaultState: PageChatContextState = {
  pageHint: 'User is on the main dashboard',
};

const ChatContext = createContext<ChatContextType>({
  context: defaultState,
  setPageContext: () => {},
  isChatOpen: false,
  setIsChatOpen: () => {},
});

export const ChatContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [context, setContext] = useState<PageChatContextState>(defaultState);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const setPageContext = React.useCallback((newCtx: Partial<PageChatContextState>) => {
    setContext((prev) => {
      // Avoid unnecessary state updates if nothing changed
      let hasChanges = false;
      for (const key in newCtx) {
        if (newCtx[key as keyof PageChatContextState] !== prev[key as keyof PageChatContextState]) {
          hasChanges = true;
          break;
        }
      }
      return hasChanges ? { ...prev, ...newCtx } : prev;
    });
  }, []);

  return (
    <ChatContext.Provider value={{ context, setPageContext, isChatOpen, setIsChatOpen }}>
      {children}
    </ChatContext.Provider>
  );
};

export function useChatContext() {
  return useContext(ChatContext);
}
