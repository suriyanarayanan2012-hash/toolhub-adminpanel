const API = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1').replace(
  /\/$/,
  '',
);

const TOKEN_KEY = 'dt_admin_token';

function getStoredToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

function setStoredToken(token) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function adminApi(path, { method = 'GET', body } = {}) {
  const token = getStoredToken();
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API}${path}`, {
    method,
    credentials: 'include',
    headers: Object.keys(headers).length ? headers : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) {
    setStoredToken('');
  }
  if (!response.ok) throw Error(data?.error?.message || 'Request failed.');
  if (path === '/auth/login' && data?.data?.token) {
    setStoredToken(data.data.token);
  }
  if (path === '/auth/logout') {
    setStoredToken('');
  }
  return data.data;
}

export const publicSiteUrl = (
  import.meta.env.VITE_PUBLIC_SITE_URL || 'http://localhost:5173'
).replace(/\/$/, '');
