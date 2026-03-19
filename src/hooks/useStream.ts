'use client';

import { useState, useCallback } from 'react';

interface UseStreamReturn {
  streamText: string;
  isStreaming: boolean;
  error: string | null;
  start: (url: string, body: object, onComplete?: (fullText: string) => void) => Promise<void>;
  reset: () => void;
}

export function useStream(): UseStreamReturn {
  const [streamText, setStreamText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const start = useCallback(async (url: string, body: object, onComplete?: (fullText: string) => void) => {
    setStreamText('');
    setError(null);
    setIsStreaming(true);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || `HTTPエラー: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('ストリームを取得できませんでした');

      const decoder = new TextDecoder();
      let fullText = '';
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6).trim();
          if (data === '[DONE]') {
            onComplete?.(fullText);
            return;
          }
          try {
            const parsed = JSON.parse(data);
            if (parsed.error) {
              throw new Error(parsed.error);
            }
            if (parsed.text) {
              fullText += parsed.text;
              setStreamText(fullText);
            }
          } catch (e) {
            if (e instanceof SyntaxError) continue;
            throw e;
          }
        }
      }

      onComplete?.(fullText);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '不明なエラーが発生しました';
      setError(msg);
    } finally {
      setIsStreaming(false);
    }
  }, []);

  const reset = useCallback(() => {
    setStreamText('');
    setIsStreaming(false);
    setError(null);
  }, []);

  return { streamText, isStreaming, error, start, reset };
}
