export default function Header({ pendingCount, totalCount }) {
  return (
    <header className="header">
      <div>
        <h1>Student Task Tracker</h1>
        <p>Keep track of your assignments and due dates</p>
      </div>
      <div className="counter">
        <strong>{pendingCount}</strong>
        <span>pending of {totalCount} tasks</span>
      </div>
    </header>
  );
}
