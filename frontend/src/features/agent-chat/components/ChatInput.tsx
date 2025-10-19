import React, { useState } from 'react';
import { Box, IconButton, TextField, Tooltip } from '@mui/material';
import { Send as SendIcon } from '@mui/icons-material';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

/**
 * ChatInput provides a multiline text field and send button for the user to
 * submit prompts to the agent.  Pressing Enter sends the message unless
 * Shift+Enter is held to insert a newline.
 */
const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled = false }) => {
  const [value, setValue] = useState('');

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue('');
  };

  return (
    <Box sx={{ display: 'flex', p: 2, gap: 1, alignItems: 'flex-end', bgcolor: 'background.paper' }}>
      <TextField
        fullWidth
        multiline
        maxRows={4}
        disabled={disabled}
        placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
          }
        }}
        variant="outlined"
        size="small"
      />
      <Tooltip title="Send message">
        <span>
          <IconButton
            color="primary"
            onClick={handleSend}
            disabled={disabled || !value.trim()}
            size="large"
          >
            <SendIcon />
          </IconButton>
        </span>
      </Tooltip>
    </Box>
  );
};

export default ChatInput;