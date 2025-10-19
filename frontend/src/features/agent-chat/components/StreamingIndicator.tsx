import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';

/**
 * StreamingIndicator shows a spinner and message when the agent is
 * generating a response.  It is displayed between the message list and
 * input field.
 */
const StreamingIndicator: React.FC = () => {
  return (
    <Box display="flex" alignItems="center" p={2} gap={1}>
      <CircularProgress size={16} thickness={5} />
      <Typography variant="body2">Agent is typing...</Typography>
    </Box>
  );
};

export default StreamingIndicator;