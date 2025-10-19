// A simple HTTP client wrapper around the native fetch API.  This module
// centralizes the base URL configuration and error handling logic for all
// network requests made by the agent chat feature.  It can easily be
// extended to inject authentication headers or intercept responses.

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `HTTP error ${response.status}`);
  }
  // If the response has no content (e.g. 204 No Content) return null
  if (response.status === 204) {
    // @ts-ignore
    return null;
  }
  return response.json() as Promise<T>;
}

export { BASE_URL };