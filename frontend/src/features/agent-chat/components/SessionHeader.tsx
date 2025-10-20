import React from 'react';
import { AppBar, Toolbar, Typography, Box, Chip } from '@mui/material';
import { Chat as ChatIcon } from '@mui/icons-material';
import { useChatStore } from '../store/chatStore';

interface SessionHeaderProps {
  sessionId: string;
}

/**
 * SessionHeader displays high-level information about the current session.
 * It shows the session identifier and a summarized view of the session
 * state.  You can customize this component to surface important pieces of
 * state to the user (e.g. last topic, user name, etc.).
 */
const SessionHeader: React.FC<SessionHeaderProps> = ({ sessionId }) => {
  // const sessionState = useChatStore((state) => state.sessionState);
  const isStreaming = useChatStore((state) => state.isStreaming);

  return (
    <AppBar position="static" elevation={1}>
      <Toolbar>
        <ChatIcon sx={{ mr: 2 }} />
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="div">
            ADK Agent Chat
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.8 }}>
            Session: {sessionId}
          </Typography>
        </Box>
        {isStreaming && (
          <Chip
            label="Agent typing..."
            color="secondary"
            size="small"
            sx={{ ml: 2 }}
          />
        )}
      </Toolbar>
    </AppBar>
  );
};

export default SessionHeader;