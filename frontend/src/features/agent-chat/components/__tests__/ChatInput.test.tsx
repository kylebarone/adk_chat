import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ChatInput from '../ChatInput';

describe('ChatInput', () => {
  const mockOnSend = jest.fn();

  beforeEach(() => {
    mockOnSend.mockClear();
  });

  it('renders the input field', () => {
    render(<ChatInput onSend={mockOnSend} />);
    const input = screen.getByPlaceholderText(/type your message/i);
    expect(input).toBeInTheDocument();
  });

  it('sends message when send button is clicked', async () => {
    const user = userEvent.setup();
    render(<ChatInput onSend={mockOnSend} />);

    const input = screen.getByPlaceholderText(/type your message/i);
    const sendButton = screen.getByRole('button');

    await user.type(input, 'Hello, Agent!');
    await user.click(sendButton);

    expect(mockOnSend).toHaveBeenCalledWith('Hello, Agent!');
  });

  it('sends message when Enter key is pressed', async () => {
    render(<ChatInput onSend={mockOnSend} />);
    const input = screen.getByPlaceholderText(/type your message/i);

    await userEvent.type(input, 'Test message{Enter}');

    expect(mockOnSend).toHaveBeenCalledWith('Test message');
  });

  it('adds newline when Shift+Enter is pressed', async () => {
    render(<ChatInput onSend={mockOnSend} />);
    const input = screen.getByPlaceholderText(/type your message/i);

    await userEvent.type(input, 'Line 1{Shift>}{Enter}{/Shift}Line 2');

    expect(mockOnSend).not.toHaveBeenCalled();
    expect(input).toHaveValue('Line 1\nLine 2');
  });

  it('clears input after sending message', async () => {
    const user = userEvent.setup();
    render(<ChatInput onSend={mockOnSend} />);

    const input = screen.getByPlaceholderText(/type your message/i);
    await user.type(input, 'Test message');
    await user.click(screen.getByRole('button'));

    expect(input).toHaveValue('');
  });

  it('does not send empty messages', async () => {
    const user = userEvent.setup();
    render(<ChatInput onSend={mockOnSend} />);

    const sendButton = screen.getByRole('button');
    await user.click(sendButton);

    expect(mockOnSend).not.toHaveBeenCalled();
  });

  it('disables input when disabled prop is true', () => {
    render(<ChatInput onSend={mockOnSend} disabled />);
    const input = screen.getByPlaceholderText(/type your message/i);
    expect(input).toBeDisabled();
  });

  it('disables send button when input is empty', () => {
    render(<ChatInput onSend={mockOnSend} />);
    const sendButton = screen.getByRole('button');
    expect(sendButton).toBeDisabled();
  });
});
