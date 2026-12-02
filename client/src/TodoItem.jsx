import { useState } from "react";

export default function TodoItem({ todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  function saveEdit(event) {
    event.preventDefault();
    if (draft.trim() && draft !== todo.title) {
      onUpdate(todo.id, { title: draft });
    }
    setIsEditing(false);
  }

  function cancelEdit() {
    setDraft(todo.title);
    setIsEditing(false);
  }

  return (
    <li className={`todo ${todo.completed ? "done" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onUpdate(todo.id, { completed: !todo.completed })}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? "not done" : "done"}`}
      />

      {isEditing ? (
        <form className="edit-form" onSubmit={saveEdit}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && cancelEdit()}
            aria-label="Edit to-do"
            autoFocus
          />
          <button type="submit">Save</button>
          <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>
        </form>
      ) : (
        <>
          <span className="title">{todo.title}</span>
          <button className="secondary" onClick={() => setIsEditing(true)}>Edit</button>
          <button className="danger" onClick={() => onDelete(todo.id)}>Delete</button>
        </>
      )}
    </li>
  );
}
