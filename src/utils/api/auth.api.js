import { store } from '../../store/store';
import { setCurrentUser } from '../../store/user.reducer';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export async function register({ name, email, password }) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include', // allow cookie to be set
    body: JSON.stringify({ name, email, password })
  });
  const data = await handleResponse(res);
  // store access token for API calls
  localStorage.setItem('token', data.token);
  store.dispatch(setCurrentUser(data.user));
  return data;
}

export async function login({ email, password }) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password })
  });
  const data = await handleResponse(res);
  localStorage.setItem('token', data.token);
  store.dispatch(setCurrentUser(data.user));
  return data;
}

export function getAuthHeader() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function refreshToken() {
  const res = await fetch(`${API_BASE}/api/auth/refresh`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' }
  });
  const data = await handleResponse(res);
  if (data.token) localStorage.setItem('token', data.token);
  return data.token;
}

export async function logout() {
  await fetch(`${API_BASE}/api/auth/logout`, {
    method: 'POST',
    credentials: 'include'
  });
  localStorage.removeItem('token');
  store.dispatch(setCurrentUser(null));
}

export async function getMe() {
  // try access token first
  let res = await fetch(`${API_BASE}/api/auth/me`, {
    method: 'GET',
    headers: { ...getAuthHeader(), 'Content-Type': 'application/json' }
  });
  if (res.status === 401) {
    // try refresh
    try {
      await refreshToken();
      res = await fetch(`${API_BASE}/api/auth/me`, {
        method: 'GET',
        headers: { ...getAuthHeader(), 'Content-Type': 'application/json' }
      });
    } catch (e) {
      throw new Error('Not authenticated');
    }
  }
  const data = await handleResponse(res);
  store.dispatch(setCurrentUser(data.user));
  return data.user;
}
