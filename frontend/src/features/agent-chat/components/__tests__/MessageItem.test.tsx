import React from 'react';
import { render, screen } from '@testing-library/react';
import MessageItem from '../MessageItem';
import type { AdkEvent } from '../../types';

describe('MessageItem', () => {
  it('renders user message correctly', () => {
    const userEvent: AdkEvent = {
      id: '1',
      invocation_id: 'inv1',
      author: 'user',
      content: {
        role: 'user',
        parts: [{ text: 'Hello, Agent!' }],
      },
      is_final_response: true,
    };

    render(<MessageItem event={userEvent} />);
    expect(screen.getByText('You')).toBeInTheDocument();
    expect(screen.getByText('Hello, Agent!')).toBeInTheDocument();
  });

  it('renders agent message correctly', () => {
    const agentEvent: AdkEvent = {
      id: '2',
      invocation_id: 'inv2',
      author: 'agent',
      content: {
        role: 'model',
        parts: [{ text: 'Hello, User!' }],
      },
      is_final_response: true,
    };

    render(<MessageItem event={agentEvent} />);
    expect(screen.getByText('Agent')).toBeInTheDocument();
    expect(screen.getByText('Hello, User!')).toBeInTheDocument();
  });

  it('renders multiple text parts', () => {
    const event: AdkEvent = {
      id: '3',
      invocation_id: 'inv3',
      author: 'agent',
      content: {
        role: 'model',
        parts: [
          { text: 'First part' },
          { text: 'Second part' },
        ],
      },
      is_final_response: true,
    };

    render(<MessageItem event={event} />);
    expect(screen.getByText('First part')).toBeInTheDocument();
    expect(screen.getByText('Second part')).toBeInTheDocument();
  });

  it('renders error message when error exists', () => {
    const errorEvent: AdkEvent = {
      id: '4',
      invocation_id: 'inv4',
      author: 'agent',
      content: {
        role: 'model',
        parts: [],
      },
      is_final_response: true,
      error: 'Something went wrong',
    };

    render(<MessageItem event={errorEvent} />);
    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
  });
});
