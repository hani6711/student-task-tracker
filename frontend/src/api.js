// All communication with the backend lives here; the frontend never touches the database
const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

async function request(path, options) {
  let response;
  try {
    response = await fetch(`${BASE_URL}/api/tasks${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.');
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.message || `Request failed (${response.status})`);
  }
  return body;
}

export const getTasks = () => request('');
export const createTask = (task) => request('', { method: 'POST', body: JSON.stringify(task) });
export const updateTask = (id, changes) =>
  request(`/${id}`, { method: 'PATCH', body: JSON.stringify(changes) });
export const deleteTask = (id) => request(`/${id}`, { method: 'DELETE' });
