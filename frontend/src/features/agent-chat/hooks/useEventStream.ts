import { useCallback, useRef, useState } from 'react';
import { BASE_URL } from '../../../shared/api/client';
import type { AdkEvent } from '../types';

interface UseEventStreamOptions {
  appName: string;
  userId: string;
  sessionId: string;
  onEvent: (event: AdkEvent) => void;
  onComplete?: () => void;
  onError?: (err: any) => void;
}

/**
 * useEventStream establishes a Server-Sent Events (SSE) connection to the
 * ADK backend.  When a user sends a message, this hook posts the message to
 * the `/run_sse` endpoint and streams incoming events.  Events are parsed
 * from lines beginning with `data:`.  The special token `[DONE]` signals
 * completion.  Consumers provide callbacks to handle events, completion and
 * errors.  The returned `isStreaming` flag indicates whether a stream is
 * currently active.
 */
export function useEventStream({
  appName,
  userId,
  sessionId,
  onEvent,
  onComplete,
  onError,
}: UseEventStreamOptions) {
  const [isStreaming, setIsStreaming] = useState(false);
  const controllerRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(
    async (text: string) => {
      setIsStreaming(true);
      const controller = new AbortController();
      controllerRef.current = controller;
      try {
        const response = await fetch(
          `${BASE_URL}/apps/${appName}/users/${userId}/sessions/${sessionId}/run_sse`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message: {
                role: 'user',
                parts: [{ text }],
              },
              streaming: true,
            }),
            signal: controller.signal,
          },
        );
        if (!response.body) {
          throw new Error('No response body for SSE');
        }
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        // Continuously read from the stream
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed) continue;
            if (trimmed.startsWith('data:')) {
              const data = trimmed.slice(5).trim();
              if (data === '[DONE]') {
                if (onComplete) onComplete();
                setIsStreaming(false);
                return;
              }
              try {
                const parsed: AdkEvent = JSON.parse(data);
                onEvent(parsed);
              } catch (err) {
                console.error('Failed to parse SSE event', err);
              }
            }
          }
        }
        if (onComplete) onComplete();
      } catch (err) {
        if (onError) onError(err);
      } finally {
        setIsStreaming(false);
      }
    },
    [appName, userId, sessionId, onEvent, onComplete, onError],
  );

  const abort = useCallback(() => {
    controllerRef.current?.abort();
    setIsStreaming(false);
  }, []);

  return { sendMessage, isStreaming, abort };
}