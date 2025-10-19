import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HomePage from '../HomePage';

// Mock the router navigation
const mockNavigate = jest.fn();
jest.mock('@tanstack/react-router', () => ({
  useNavigate: () => mockNavigate,
}));

describe('HomePage', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('renders the welcome message', () => {
    render(<HomePage />);
    expect(screen.getByText(/ADK Agent Chat/i)).toBeInTheDocument();
    expect(screen.getByText(/Welcome to the Agent Development Kit/i)).toBeInTheDocument();
  });

  it('navigates to chat when Start Chat button is clicked', async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    const startButton = screen.getByRole('button', { name: /start chat/i });
    await user.click(startButton);

    expect(mockNavigate).toHaveBeenCalledWith({ to: '/chat/default' });
  });
});
