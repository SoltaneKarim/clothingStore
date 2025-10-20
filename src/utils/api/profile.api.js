import { getAuthHeader } from './auth.api';
import { store } from '../../store/store';
import { setCurrentUser } from '../../store/user.reducer';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function saveProfile(profile) {
  const res = await fetch(`${API_BASE}/api/auth/profile`, {
    method: 'PUT',
    headers: { ...getAuthHeader(), 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(profile)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Failed to save profile');
  if (data.user) store.dispatch(setCurrentUser(data.user));
  return data.user;
}
