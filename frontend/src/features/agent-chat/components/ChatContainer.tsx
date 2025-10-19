import React, { useEffect } from 'react';
import { Box, Paper, CircularProgress, Alert, Container } from '@mui/material';
import { useSession } from '../hooks/useSession';
import { useEventStream } from '../hooks/useEventStream';
import { useChatStore } from '../store/chatStore';
import type { AdkEvent } from '../types';
import SessionHeader from './SessionHeader';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import StreamingIndicator from './StreamingIndicator';

interface ChatContainerProps {
  appName: string;
  userId: string;
  sessionId: string;
}

/**
 * ChatContainer orchestrates the overall agent chat feature.  It fetches the
 * session, initializes local state, sets up the SSE stream for new events and
 * renders the header, message list, streaming indicator and chat input.
 */
const ChatContainer: React.FC<ChatContainerProps> = ({ appName, userId, sessionId }) => {
  const { data: sessionData, isLoading, error } = useSession(appName, userId, sessionId);
  const addEvent = useChatStore((state) => state.addEvent);
  const updateSessionState = useChatStore((state) => state.updateSessionState);
  const clear = useChatStore((state) => state.clear);
  const setStreaming = useChatStore((state) => state.setStreaming);

  // Initialize local store with session data when it becomes available
  useEffect(() => {
    if (sessionData) {
      clear();
      // Merge initial session state
      if (sessionData.state) {
        updateSessionState(sessionData.state);
      }
      // Append historical events, if any
      if (Array.isArray(sessionData.events)) {
        sessionData.events.forEach((evt: AdkEvent) => addEvent(evt));
      }
    }
  }, [sessionData, addEvent, updateSessionState, clear]);

  // SSE streaming hook
  const { sendMessage, isStreaming, abort } = useEventStream({
    appName,
    userId,
    sessionId,
    onEvent: (event) => {
      addEvent(event);
    },
    onComplete: () => {
      // no-op: final event will be added in onEvent
    },
    onError: (err) => {
      console.error('SSE error', err);
    },
  });

  // Keep store's streaming flag in sync with hook
  useEffect(() => {
    setStreaming(isStreaming);
  }, [isStreaming, setStreaming]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (isStreaming) {
        abort();
      }
    };
  }, [isStreaming, abort]);

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <CircularProgress />
          <Box sx={{ mt: 2 }}>Loading session...</Box>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error">
          Error loading session: {(error as Error).message}
        </Alert>
      </Container>
    );
  }

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    // Optimistically add the user event immediately for a responsive UI
    const userEvent: AdkEvent = {
      id: `user_${Date.now()}`,
      invocation_id: `${Date.now()}`,
      author: 'user',
      content: {
        role: 'user',
        parts: [{ text }],
      },
      is_final_response: true,
    } as AdkEvent;
    addEvent(userEvent);
    sendMessage(text);
  };

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <SessionHeader sessionId={sessionId} />
      <Container maxWidth="lg" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', py: 2, overflow: 'hidden' }}>
        <Paper elevation={2} sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
            <MessageList />
          </Box>
          {isStreaming && <StreamingIndicator />}
          <Box sx={{ borderTop: 1, borderColor: 'divider' }}>
            <ChatInput onSend={handleSend} disabled={isStreaming} />
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default ChatContainer;