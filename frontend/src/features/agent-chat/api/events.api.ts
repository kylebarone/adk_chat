import { apiFetch } from '../../../shared/api/client';

/**
 * Fetch events for a session.  This wrapper can be used to retrieve
 * historical events outside of the initial session object.  It is not
 * required for streaming, which is handled via the SSE endpoint. */
export async function getEvents(appName: string, userId: string, sessionId: string) {
  return apiFetch(`/apps/${appName}/users/${userId}/sessions/${sessionId}/events`);
}