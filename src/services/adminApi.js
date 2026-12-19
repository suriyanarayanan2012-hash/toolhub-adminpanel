const API = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1').replace(
  /\/$/,
  '',
);

export async function adminApi(path, { method = 'GET', body } = {}) {
  const response = await fetch(`${API}${path}`, {
    method,
    credentials: 'include',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw Error(data?.error?.message || 'Request failed.');
  return data.data;
}

export const publicSiteUrl = (
  import.meta.env.VITE_PUBLIC_SITE_URL || 'http://localhost:5173'
).replace(/\/$/, '');
