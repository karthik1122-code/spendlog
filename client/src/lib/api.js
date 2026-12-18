// One small helper: send JSON, throw the server's error message if the request fails.
export async function api(path, method = 'GET', body) {
  if (import.meta.env.MODE === 'sample') return (await import('./sample.js')).sample(path, method, body);
  const res = await fetch('/api' + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}
