import { ENV } from '../config/env.js';

const TOKEN_KEY = 'vistara_auth_token';
const USER_KEY = 'vistara_user';

export function getAuthToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

export function setSessionAuth(token, user) {
  if (token) sessionStorage.setItem(TOKEN_KEY, token);
  if (user) sessionStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getStoredUser() {
  try {
    const raw = sessionStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearSessionAuth() {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}

export async function apiRequest(path, options = {}) {
  const token = getAuthToken();
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${ENV.API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  if (response.status === 401) {
    clearSessionAuth();
    window.dispatchEvent(new Event('vistara:unauthorized'));
    throw new Error('Session expired. Please sign in again.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}
