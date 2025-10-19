import React from 'react';
import { Box } from '@mui/material';
import { useChatStore } from '../store/chatStore';
import MessageItem from './MessageItem';

/**
 * MessageList renders all events stored in the chat store.  In a production
 * application you might use virtualization (e.g. react-window) for better
 * performance with long conversations.  Here we simply map over the events.
 */
const MessageList: React.FC = () => {
  const events = useChatStore((state) => state.events);
  return (
    <Box p={2}>
      {events.map((event) => (
        <MessageItem key={event.id} event={event} />
      ))}
    </Box>
  );
};

export default MessageList;