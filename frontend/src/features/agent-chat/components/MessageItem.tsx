import React from 'react';
import { Box, Paper, Typography, Avatar } from '@mui/material';
import { Person as PersonIcon, SmartToy as BotIcon } from '@mui/icons-material';
import type { AdkEvent } from '../types';
import TextRenderer from './renderers/TextRenderer';
import FunctionCallRenderer from './renderers/FunctionCallRenderer';
import FunctionResponseRenderer from './renderers/FunctionResponseRenderer';
import ArtifactRenderer from './renderers/ArtifactRenderer';
import ErrorRenderer from './renderers/ErrorRenderer';

interface MessageItemProps {
  event: AdkEvent;
}

/**
 * MessageItem displays a single event.  It delegates rendering of each part
 * (text, function call/response) to specialized components.  If the event
 * includes artifact deltas or an error message those are also shown.
 */
const MessageItem: React.FC<MessageItemProps> = ({ event }) => {
  const { author, content, actions, error } = event;
  const isUser = author === 'user';

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: isUser ? 'row-reverse' : 'row',
        mb: 2,
        gap: 1,
      }}
    >
      <Avatar
        sx={{
          bgcolor: isUser ? 'primary.main' : 'secondary.main',
          width: 32,
          height: 32,
        }}
      >
        {isUser ? <PersonIcon /> : <BotIcon />}
      </Avatar>
      <Box sx={{ maxWidth: '70%' }}>
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            mb: 0.5,
            color: 'text.secondary',
            textAlign: isUser ? 'right' : 'left',
          }}
        >
          {author === 'user' ? 'You' : 'Agent'}
        </Typography>
        <Paper
          elevation={1}
          sx={{
            p: 1.5,
            bgcolor: isUser ? 'primary.light' : 'background.paper',
            color: isUser ? 'primary.contrastText' : 'text.primary',
          }}
        >
          {content.parts.map((part, idx) => {
            if (part.text) {
              return <TextRenderer key={idx} text={part.text} isUser={isUser} />;
            }
            if (part.function_call) {
              return <FunctionCallRenderer key={idx} call={part.function_call} />;
            }
            if (part.function_response) {
              return <FunctionResponseRenderer key={idx} response={part.function_response} />;
            }
            return null;
          })}
          {actions?.artifact_delta && (
            <ArtifactRenderer artifact={actions.artifact_delta} />
          )}
          {error && <ErrorRenderer error={error} />}
        </Paper>
      </Box>
    </Box>
  );
};

export default MessageItem;