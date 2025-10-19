import React from 'react';
import { Typography } from '@mui/material';

interface TextRendererProps {
  text: string;
  isUser?: boolean;
}

/**
 * TextRenderer outputs plain text or markdown produced by the agent.  For
 * simplicity we render the raw text here.  You can extend this component to
 * support markdown rendering using a library like `marked` or `react-markdown`.
 */
const TextRenderer: React.FC<TextRendererProps> = ({ text, isUser = false }) => {
  return (
    <Typography
      variant="body1"
      sx={{
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        color: isUser ? 'inherit' : 'text.primary',
      }}
    >
      {text}
    </Typography>
  );
};

export default TextRenderer;