# Testing Guide

## Overview

This frontend application uses Jest and React Testing Library for comprehensive testing. The testing setup covers unit tests, integration tests, and component tests.

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Test Structure

```
src/
├── features/
│   └── agent-chat/
│       ├── components/
│       │   ├── __tests__/          # Component tests
│       │   │   ├── ChatInput.test.tsx
│       │   │   ├── MessageItem.test.tsx
│       │   │   └── HomePage.test.tsx
│       │   └── ...
│       └── store/
│           └── __tests__/          # Store tests
│               └── chatStore.test.ts
├── setupTests.ts                   # Jest setup
└── test-utils.tsx                  # Test utilities and providers
```

## Test Coverage

Current coverage goals:
- Branches: 70%
- Functions: 70%
- Lines: 70%
- Statements: 70%

## Writing Tests

### Component Tests

Use the custom render function from `test-utils.tsx` to ensure all providers are included:

```typescript
import { render, screen } from '../../test-utils';
import MyComponent from './MyComponent';

test('renders correctly', () => {
  render(<MyComponent />);
  expect(screen.getByText('Hello')).toBeInTheDocument();
});
```

### Store Tests

Use `renderHook` from `@testing-library/react` for testing Zustand stores:

```typescript
import { renderHook, act } from '@testing-library/react';
import { useChatStore } from '../chatStore';

test('updates state correctly', () => {
  const { result } = renderHook(() => useChatStore());
  
  act(() => {
    result.current.addEvent(event);
  });
  
  expect(result.current.events).toHaveLength(1);
});
```

## Best Practices

1. **Test user interactions**: Focus on testing what users see and do
2. **Use semantic queries**: Prefer `getByRole`, `getByLabelText` over `getByTestId`
3. **Test accessibility**: Ensure components are accessible
4. **Mock external dependencies**: Mock API calls and external services
5. **Keep tests isolated**: Each test should be independent

## Common Testing Patterns

### Testing user input

```typescript
import userEvent from '@testing-library/user-event';

test('handles user input', async () => {
  const user = userEvent.setup();
  render(<ChatInput onSend={mockFn} />);
  
  await user.type(screen.getByRole('textbox'), 'Hello');
  await user.click(screen.getByRole('button'));
  
  expect(mockFn).toHaveBeenCalledWith('Hello');
});
```

### Testing async operations

```typescript
import { waitFor } from '@testing-library/react';

test('loads data', async () => {
  render(<MyComponent />);
  
  await waitFor(() => {
    expect(screen.getByText('Loaded')).toBeInTheDocument();
  });
});
```

## Integration Testing with ADK Backend

For full integration tests with the ADK backend, you can:

1. Start the backend server: `cd backend && make run`
2. Run frontend integration tests against the real API
3. Use mock service workers (MSW) for controlled API responses

## Debugging Tests

```bash
# Run tests in debug mode
node --inspect-brk node_modules/.bin/jest --runInBand

# Run a specific test file
npm test -- ChatInput.test.tsx

# Run tests matching a pattern
npm test -- --testNamePattern="sends message"
```
