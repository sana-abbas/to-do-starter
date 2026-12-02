import { useEffect, useState } from "react";
import { getTodos, createTodo, updateTodo, deleteTodo } from "./api.js";
import TodoItem from "./TodoItem.jsx";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // READ: load to-dos once when the page opens
  useEffect(() => {
    getTodos()
      .then(setTodos)
      .catch((err) => setError(`Couldn't load to-dos: ${err.message}. Is the server running?`))
      .finally(() => setLoading(false));
  }, []);

  // CREATE
  async function handleAdd(event) {
    event.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const todo = await createTodo(newTitle);
      setTodos([...todos, todo]);
      setNewTitle("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  // UPDATE
  async function handleUpdate(id, changes) {
    try {
      const updated = await updateTodo(id, changes);
      setTodos(todos.map((t) => (t.id === id ? updated : t)));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  // DELETE
  async function handleDelete(id) {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <main className="app">
      <h1>To-do list</h1>
      <p className="subtitle">
        {loading ? "Loading…" : `${remaining} of ${todos.length} left to do`}
      </p>

      <form className="add-form" onSubmit={handleAdd}>
        <label htmlFor="new-todo" className="visually-hidden">New to-do</label>
        <input
          id="new-todo"
          type="text"
          placeholder="What needs doing?"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error" role="alert">{error}</p>}

      {!loading && todos.length === 0 && !error && (
        <p className="empty">Nothing here yet. Add your first to-do above.</p>
      )}

      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </main>
  );
}
