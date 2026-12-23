export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const done = task.status === 'Done';
  return (
    <li className={`card task ${done ? 'done' : ''}`}>
      <div className="task-top">
        <h3>{task.title}</h3>
        <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
      </div>
      {task.description && <p>{task.description}</p>}
      <p className="meta">
        Due {task.dueDate} · <strong>{task.status}</strong>
      </p>
      <div className="actions">
        <button className="btn primary" onClick={() => onToggle(task)}>
          {done ? 'Mark Pending' : 'Mark Done'}
        </button>
        <button className="btn" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn danger" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </li>
  );
}
