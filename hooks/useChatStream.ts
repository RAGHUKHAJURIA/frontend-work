import { useState, useEffect, useCallback } from 'react';
import { sendChatMessage, getChatStreamUrl } from '../lib/api';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
}

export function useChatStream(sessionId: string, userId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [streamingText, setStreamingText] = useState('');
  const [isAgentRunning, setIsAgentRunning] = useState(false);
  const [agentProgress, setAgentProgress] = useState<any>(null);

  useEffect(() => {
    if (!sessionId) return;

    const eventSource = new EventSource(getChatStreamUrl(sessionId));

    eventSource.addEventListener('message_chunk', (event) => {
      const data = JSON.parse(event.data);
      setStreamingText((prev) => prev + data.text);
    });

    eventSource.addEventListener('message_done', (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [
        ...prev,
        { id: data.messageId || Date.now().toString(), role: 'assistant', content: streamingText + data.text }
      ]);
      setStreamingText('');
      setIsAgentRunning(false);
    });

    eventSource.addEventListener('agent_started', (event) => {
      const data = JSON.parse(event.data);
      setIsAgentRunning(true);
      setAgentProgress({ status: 'started', agentName: data.agentName });
    });

    eventSource.addEventListener('agent_progress', (event) => {
      const data = JSON.parse(event.data);
      setAgentProgress({ status: 'progress', ...data });
    });

    eventSource.addEventListener('agent_completed', (event) => {
      const data = JSON.parse(event.data);
      setAgentProgress({ status: 'completed', ...data });
      setIsAgentRunning(false);
    });

    eventSource.addEventListener('error', (event: Event) => {
      try {
        const msgEvent = event as MessageEvent;
        if (msgEvent.data) {
          const data = JSON.parse(msgEvent.data);
          console.error('SSE Error:', data);
        }
      } catch (e) {
        console.error('SSE Error Event:', event);
      }
      setIsAgentRunning(false);
    });

    return () => {
      eventSource.close();
    };
  }, [sessionId, streamingText]);

  const sendMessage = useCallback(async (content: string, attachments: any[] = []) => {
    // Optimistic UI update
    const userMsgId = Date.now().toString();
    setMessages((prev) => [...prev, { id: userMsgId, role: 'user', content }]);

    try {
      await sendChatMessage(sessionId, userId, content, attachments);
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  }, [sessionId, userId]);

  return { messages, sendMessage, isAgentRunning, streamingText, agentProgress, setMessages };
}
