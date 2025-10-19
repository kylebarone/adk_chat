# ADK Frontend - Agent Chat Interface

A modern, Material-UI-based chat interface for interacting with ADK (Agent Development Kit) agents.

## Features

- 🎨 **Modern UI**: Built with Material-UI for a clean, professional look
- 💬 **Real-time Chat**: Server-sent events (SSE) for streaming responses
- 🧪 **Fully Tested**: Comprehensive Jest and React Testing Library tests
- 🎯 **Type-Safe**: Full TypeScript support with strict typing
- 🔄 **State Management**: Zustand for efficient state management
- 📦 **Production Ready**: Optimized build with Vite

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## Architecture

### Tech Stack

- **React 19**: Latest React with concurrent features
- **Material-UI 7**: Modern component library
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Zustand**: Lightweight state management
- **TanStack Query**: Data fetching and caching
- **TanStack Router**: Type-safe routing
- **Jest**: Testing framework
- **React Testing Library**: Component testing

### Project Structure

```
src/
├── features/
│   └── agent-chat/
│       ├── api/              # API client functions
│       ├── components/       # React components
│       │   ├── __tests__/    # Component tests
│       │   └── renderers/    # Content renderers
│       ├── hooks/            # Custom React hooks
│       ├── store/            # Zustand store
│       └── types.ts          # TypeScript types
├── shared/
│   └── api/                  # Shared API utilities
├── main.tsx                  # Application entry point
├── theme.ts                  # Material-UI theme
└── test-utils.tsx            # Testing utilities
```

## Components

### ChatContainer

Main container component that orchestrates the chat interface. Handles:
- Session initialization
- Event streaming
- Message display
- User input

### MessageItem

Displays individual chat messages with:
- User/Agent avatars
- Chat bubble styling
- Support for text, function calls, and artifacts
- Error handling

### ChatInput

Input component with:
- Multi-line text support
- Send button with icon
- Keyboard shortcuts (Enter to send, Shift+Enter for newline)
- Disabled state during streaming

### SessionHeader

Header component showing:
- Application title
- Session ID
- Streaming indicator

## Testing

See [TESTING.md](./TESTING.md) for detailed testing documentation.

Quick overview:
- Unit tests for individual components
- Integration tests for the chat store
- 70%+ code coverage target
- Test utilities for easy testing with providers

Run tests:
```bash
npm test                    # Run all tests
npm run test:watch         # Watch mode
npm run test:coverage      # With coverage report
```

## API Integration

The frontend connects to the ADK backend via:

1. **REST API**: Session management and message sending
2. **SSE (Server-Sent Events)**: Real-time streaming responses

### Key API Endpoints

- `GET /apps/{appName}/users/{userId}/sessions/{sessionId}` - Get session
- `POST /apps/{appName}/users/{userId}/sessions/{sessionId}/events` - Send message
- `GET /apps/{appName}/users/{userId}/sessions/{sessionId}/events/stream` - SSE stream

## Configuration

### Environment Variables

```bash
# API base URL (defaults to http://localhost:8000)
VITE_API_BASE_URL=http://localhost:8000
```

### Theme Customization

Edit `src/theme.ts` to customize Material-UI theme:

```typescript
export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    // ... more customization
  },
});
```

## Development

### Prerequisites

- Node.js 18+
- npm 9+

### Development Workflow

1. Start the backend server (see backend README)
2. Start the frontend dev server: `npm run dev`
3. Open http://localhost:5173
4. Navigate to `/chat/default` to start chatting

### Building for Production

```bash
npm run build
```

Output will be in the `dist/` directory, ready to be served statically or deployed.

## Deployment

The frontend can be deployed in several ways:

1. **Static Hosting**: Deploy the `dist/` folder to any static host (Netlify, Vercel, S3, etc.)
2. **Backend Integration**: The backend can serve the frontend (copy `dist/` to backend)
3. **Docker**: Use the provided Dockerfile for containerized deployment

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Code splitting for optimal loading
- Lazy loading for routes
- Optimized Material-UI bundle
- React Query caching for reduced API calls

## Contributing

1. Write tests for new features
2. Follow the existing code style
3. Run `npm run lint` before committing
4. Ensure all tests pass: `npm test`

## License

MIT
