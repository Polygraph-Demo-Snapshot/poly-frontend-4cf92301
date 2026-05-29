const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function getAppTitle(): Promise<string> {
  const res = await fetch(`${API_BASE}/api/app-title`);
  if (!res.ok) throw new Error('Failed to fetch app title');

  const title = (await res.json()) as unknown;
  if (typeof title !== 'string') {
    throw new Error('Invalid app title response');
  }

  return title;
}
