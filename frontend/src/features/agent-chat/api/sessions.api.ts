import { apiFetch } from '../../../shared/api/client';

/**
 * Fetch an existing session by its identifiers.  This returns the session
 * metadata along with its current state and historical events.  The
 * structure of the returned object depends on your backend API. */
export async function getSession(appName: string, userId: string, sessionId: string) {
  return apiFetch(`/apps/${appName}/users/${userId}/sessions/${sessionId}`);
}

/**
 * Create a new session.  The server will generate a new session ID and
 * initial state.  The returned value should include the new session's
 * identifier. */
export async function createSession(appName: string, userId: string) {
  return apiFetch(`/apps/${appName}/users/${userId}/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
}

/**
 * Delete a session.  This permanently removes the session and its events
 * from the backend. */
export async function deleteSession(appName: string, userId: string, sessionId: string) {
  return apiFetch(`/apps/${appName}/users/${userId}/sessions/${sessionId}`, {
    method: 'DELETE',
  });
}