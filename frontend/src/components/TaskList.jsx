import TaskCard from './TaskCard.jsx';

export default function TaskList({ tasks, ...handlers }) {
  if (tasks.length === 0) return <p className="state">No tasks to show.</p>;
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} {...handlers} />
      ))}
    </ul>
  );
}
