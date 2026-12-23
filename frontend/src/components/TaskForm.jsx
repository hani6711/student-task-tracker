import { useEffect, useState } from 'react';

const EMPTY = { title: '', description: '', priority: '', dueDate: '', status: 'Pending' };

// Checks the fields in the browser before anything is sent to the API
function validate(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'Title is required';
  else if (values.title.trim().length > 100) errors.title = 'Title must be 100 characters or fewer';
  if (!values.priority) errors.priority = 'Please choose a priority';
  if (!values.dueDate) errors.dueDate = 'Please choose a valid due date';
  return errors;
}

export default function TaskForm({ editing, onSave, onCancel }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // Pre-fill the form when a task is being edited
  useEffect(() => {
    if (editing) {
      const { title, description, priority, dueDate, status } = editing;
      setValues({ title, description, priority, dueDate, status });
    } else {
      setValues(EMPTY);
    }
    setErrors({});
  }, [editing]);

  const change = (event) => {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  async function submit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    const ok = await onSave(values);
    setSaving(false);
    if (ok) setValues(EMPTY);
  }

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <h2>{editing ? 'Edit task' : 'Add a task'}</h2>

      <label>
        Title
        <input name="title" maxLength={100} value={values.title} onChange={change} placeholder="e.g. Finish lab report" />
        {errors.title && <small className="field-error">{errors.title}</small>}
      </label>

      <label>
        Description
        <textarea name="description" rows="3" value={values.description} onChange={change} />
      </label>

      <label>
        Priority
        <select name="priority" value={values.priority} onChange={change}>
          <option value="">Select…</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        {errors.priority && <small className="field-error">{errors.priority}</small>}
      </label>

      <label>
        Due date
        <input type="date" name="dueDate" value={values.dueDate} onChange={change} />
        {errors.dueDate && <small className="field-error">{errors.dueDate}</small>}
      </label>

      <label>
        Status
        <select name="status" value={values.status} onChange={change}>
          <option>Pending</option>
          <option>Done</option>
        </select>
      </label>

      <div className="actions">
        <button className="btn primary" disabled={saving}>
          {saving ? 'Saving…' : editing ? 'Update task' : 'Add task'}
        </button>
        {editing && (
          <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}
