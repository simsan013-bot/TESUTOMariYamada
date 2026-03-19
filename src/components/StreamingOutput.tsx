'use client';

import { useEffect, useRef } from 'react';

interface Props {
  text: string;
  isStreaming: boolean;
}

export default function StreamingOutput({ text, isStreaming }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [text]);

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 min-h-48">
      <pre className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap font-sans">
        {text}
        {isStreaming && <span className="animate-pulse text-amber-400">▊</span>}
      </pre>
      <div ref={bottomRef} />
    </div>
  );
}
