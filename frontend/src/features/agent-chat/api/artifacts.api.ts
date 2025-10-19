import { apiFetch } from '../../../shared/api/client';

/**
 * List artifacts associated with a session.  Returns an array of artifact
 * metadata objects.  The exact shape depends on your backend. */
export async function listArtifacts(appName: string, userId: string, sessionId: string) {
  return apiFetch(`/apps/${appName}/users/${userId}/sessions/${sessionId}/artifacts`);
}

/**
 * Fetch an artifact's contents.  For binary data (e.g. images) you may
 * want to request with base64 encoding or handle the response differently.
 * This helper uses JSON by default, which works for text-based formats. */
export async function getArtifact(appName: string, userId: string, sessionId: string, filename: string) {
  return apiFetch(`/apps/${appName}/users/${userId}/sessions/${sessionId}/artifacts/${filename}`);
}