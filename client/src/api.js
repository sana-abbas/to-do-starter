// All the code that talks to the backend lives here.
// If VITE_API_URL is empty, requests go to the same address as the page.
const API_URL = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || `Request failed (${response.status})`);
  }

  // DELETE returns no content
  if (response.status === 204) return null;
  return response.json();
}

export const getTodos = () => request("/todos");

export const createTodo = (title) =>
  request("/todos", { method: "POST", body: JSON.stringify({ title }) });

export const updateTodo = (id, changes) =>
  request(`/todos/${id}`, { method: "PUT", body: JSON.stringify(changes) });

export const deleteTodo = (id) =>
  request(`/todos/${id}`, { method: "DELETE" });
