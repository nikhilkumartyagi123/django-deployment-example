import { clearSession, request, saveSession } from './client';

export const register = (email, password) =>
  request('/auth/register', { auth: false, method: 'POST', body: JSON.stringify({ email, password }) });

export async function login(email, password) {
  let tokens;
  try {
    tokens = await request('/auth/login', { auth: false, method: 'POST', body: JSON.stringify({ email, password }) });
  } catch {
    throw new Error('Invalid email or password.');
  }
  const session = {
    email,
    accessToken: tokens.accessToken,
    expiresAt: Date.now() + tokens.expiresIn * 1000,
  };
  saveSession(session);
  return session;
}

export const logout = clearSession;
