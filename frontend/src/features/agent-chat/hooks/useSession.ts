import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSession, createSession, deleteSession } from '../api/sessions.api';

interface SessionData {
  id: string;
  state: Record<string, any>;
  events: any[];
}

/**
 * useSession fetches session data and caches it using TanStack Query.  It
 * automatically revalidates on window focus and reconnects.  The returned
 * object contains loading and error states along with the session data.
 */
export function useSession(appName: string, userId: string, sessionId: string) {
  return useQuery<SessionData>({
    queryKey: ['session', appName, userId, sessionId],
    queryFn: () => getSession(appName, userId, sessionId) as Promise<SessionData>,
    enabled: Boolean(appName && userId && sessionId),
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to create a new session.  On success it inserts the new session into
 * the query cache so that subsequent reads are instant. */
export function useCreateSession(appName: string, userId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => createSession(appName, userId),
    onSuccess: (data: any) => {
      if (data?.id) {
        queryClient.setQueryData(['session', appName, userId, data.id], data);
      }
    },
  });
}

/**
 * Hook to delete a session.  After deletion it removes the session from
 * the query cache. */
export function useDeleteSession(appName: string, userId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (sessionId: string) => deleteSession(appName, userId, sessionId),
    onSuccess: (_data, sessionId) => {
      queryClient.removeQueries({ queryKey: ['session', appName, userId, sessionId] });
    },
  });
}