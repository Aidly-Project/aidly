import { apiFetch, setAuthToken } from './api';

export async function signup(input: { fullName: string; email: string; username: string; password: string; }) {
  const res = await apiFetch('/api/auth/register', { method: 'POST', body: JSON.stringify(input) });
  return res;
}

export async function login(input: { email: string; password: string; }) {
  const res = await apiFetch('/api/auth/login', { method: 'POST', body: JSON.stringify(input) });
  await setAuthToken(res.token);
  return res;
}

export async function getMe() {
  return apiFetch('/api/profile/me');
}

export async function updateMe(update: any) {
  return apiFetch('/api/profile/me', { method: 'PUT', body: JSON.stringify(update) });
}

