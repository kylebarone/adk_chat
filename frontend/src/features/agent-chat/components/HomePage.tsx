import React from 'react';
import { Container, Typography, Paper, Button, Box } from '@mui/material';
import { Chat as ChatIcon } from '@mui/icons-material';
import { useNavigate } from '@tanstack/react-router';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleStartChat = () => {
    navigate({ to: '/chat/default' });
  };

  return (
    <Container maxWidth="md" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Box sx={{ mb: 3 }}>
          <ChatIcon sx={{ fontSize: 64, color: 'primary.main' }} />
        </Box>
        <Typography variant="h2" gutterBottom>
          ADK Agent Chat
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Welcome to the Agent Development Kit (ADK) Chat Interface. This application allows you to
          interact with AI agents powered by the ADK backend.
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          Click the button below to start a new chat session, or navigate to{' '}
          <code>/chat/&lt;sessionId&gt;</code> to continue an existing conversation.
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<ChatIcon />}
            onClick={handleStartChat}
          >
            Start Chat
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default HomePage;
