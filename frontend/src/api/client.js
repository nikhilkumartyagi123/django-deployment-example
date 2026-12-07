import { API_BASE_URL } from '../config';

const STORAGE_KEY = 'employeeApi.auth';
let unauthorizedHandler = null;

export function getSession() {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (session?.accessToken && session.expiresAt > Date.now()) {
      return session;
    }
  } catch {
    // Ignore malformed storage.
  }
  localStorage.removeItem(STORAGE_KEY);
  return null;
}

export function saveSession(session) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
}

export function onUnauthorized(handler) {
  unauthorizedHandler = handler;
}

async function errorMessage(response) {
  try {
    const body = await response.json();
    if (body?.message) return body.message;
    if (body?.errors) return Object.values(body.errors).flat().join(' ');
    if (body?.detail) return body.detail;
    if (body?.title) return body.title;
  } catch {
    // Response had no JSON body.
  }
  return `Request failed with status ${response.status}`;
}

export async function request(path, { auth = true, ...options } = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const session = auth ? getSession() : null;
  if (session) {
    headers.Authorization = `Bearer ${session.accessToken}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });

  if (auth && response.status === 401) {
    clearSession();
    unauthorizedHandler?.();
    throw new Error('Your session has expired. Please sign in again.');
  }

  if (!response.ok) {
    throw new Error(await errorMessage(response));
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}
