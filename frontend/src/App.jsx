import { useCallback, useEffect, useState } from 'react';
import * as api from './api';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import TaskList from './components/TaskList.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setTasks(await api.getTasks());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Returns true on success so the form knows when to reset itself
  async function handleSave(values) {
    setError('');
    try {
      if (editing) {
        const updated = await api.updateTask(editing.id, values);
        setTasks((list) => list.map((t) => (t.id === updated.id ? updated : t)));
        setEditing(null);
      } else {
        const created = await api.createTask(values);
        setTasks((list) => [created, ...list]);
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleToggle(task) {
    setError('');
    try {
      const status = task.status === 'Done' ? 'Pending' : 'Done';
      const updated = await api.updateTask(task.id, { status });
      setTasks((list) => list.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    const task = deleting;
    setDeleting(null);
    setError('');
    try {
      await api.deleteTask(task.id);
      setTasks((list) => list.filter((t) => t.id !== task.id));
      if (editing?.id === task.id) setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(task) {
    setEditing(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;
  const visibleTasks = tasks.filter(
    (t) =>
      (statusFilter === 'All' || t.status === statusFilter) &&
      t.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      <Header pendingCount={pendingCount} totalCount={tasks.length} />
      <main className="layout">
        <TaskForm editing={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
        <section>
          <FilterBar
            status={statusFilter}
            onStatusChange={setStatusFilter}
            search={search}
            onSearchChange={setSearch}
          />
          {error && (
            <div className="error-banner" role="alert">
              <span>{error}</span>
              <button className="btn" onClick={loadTasks}>Retry</button>
            </div>
          )}
          {loading ? (
            <p className="state">Loading…</p>
          ) : (
            <TaskList
              tasks={visibleTasks}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={setDeleting}
            />
          )}
        </section>
      </main>
      {deleting && (
        <ConfirmDialog
          message={`Delete "${deleting.title}"? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </>
  );
}
