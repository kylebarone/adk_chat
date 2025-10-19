import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Router, RouterProvider } from '@tanstack/react-router';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from './theme';
import ChatContainer from './features/agent-chat/components/ChatContainer';
import HomePage from './features/agent-chat/components/HomePage';
import './index.css';

// Define the root route
const rootRoute = new Route({
  getParentRoute: () => null as any,
  path: '/',
  component: HomePage,
});

// Chat route with a dynamic sessionId
const chatRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/chat/:sessionId',
  component: function ChatRoute() {
    const params = chatRoute.useParams();
    const sessionId = params.sessionId;

    // In a real application these would come from authentication context
    const appName = 'defaultApp';
    const userId = 'user';

    return (
      <ChatContainer appName={appName} userId={userId} sessionId={sessionId} />
    );
  },
});

// Attach the chat route to the root route
rootRoute.addChildren([chatRoute]);

// Create the router instance
const router = new Router({
  routeTree: rootRoute,
});

// Set up a QueryClient for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

// Render the application
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>
  </React.StrictMode>,
);

