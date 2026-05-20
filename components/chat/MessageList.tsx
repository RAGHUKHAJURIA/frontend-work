import React, { useRef, useEffect } from 'react';
import { MessageBubble } from './MessageBubble';

interface MessageListProps {
  messages: Array<{ id: string; role: 'user' | 'assistant'; content: string }>;
  streamingText: string;
}

export function MessageList({ messages, streamingText }: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, streamingText]);

  return (
    <div className="w-full flex flex-col pt-4">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} role={msg.role} content={msg.content} />
      ))}
      
      {streamingText && (
        <MessageBubble role="assistant" content={streamingText} />
      )}
      
      <div ref={scrollRef} className="h-4" />
    </div>
  );
}
