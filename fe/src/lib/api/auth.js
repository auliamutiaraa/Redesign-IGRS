import { request, shouldMock } from '../api';

const MOCK_USER = { id: 'admin-1', username: 'admin' };
const MOCK_PASS = 'admin123';

export async function login(username, password) {
  if (!shouldMock()) {
    try {
      const result = await request('POST', '/auth/login', { body: { username, password } });
      if (result.token) {
        localStorage.setItem('igrs_token', result.token);
      }
      localStorage.setItem('igrs_auth', 'true');
      localStorage.setItem('igrs_user', JSON.stringify(result.user));
      return result;
    } catch { /* fallback to mock */ }
  }

  if (username === 'admin' && password === MOCK_PASS) {
    localStorage.setItem('igrs_auth', 'true');
    localStorage.setItem('igrs_user', JSON.stringify(MOCK_USER));
    return { token: 'mock-token', user: MOCK_USER };
  }
  throw new Error('Username atau password salah');
}

export async function logout() {
  if (!shouldMock()) {
    try {
      await request('POST', '/auth/logout');
    } catch { /* fallback to mock */ }
  }

  localStorage.removeItem('igrs_auth');
  localStorage.removeItem('igrs_user');
  localStorage.removeItem('igrs_token');
  return { message: 'Logged out' };
}

export async function getMe() {
  if (!shouldMock()) {
    try {
      return await request('GET', '/auth/me');
    } catch { /* fallback to mock */ }
  }

  const raw = localStorage.getItem('igrs_user');
  if (!raw) throw new Error('Not authenticated');
  return { user: JSON.parse(raw) };
}

export function isLoggedIn() {
  return localStorage.getItem('igrs_auth') === 'true';
}
