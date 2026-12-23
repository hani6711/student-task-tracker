const STATUSES = ['All', 'Pending', 'Done'];

export default function FilterBar({ status, onStatusChange, search, onSearchChange }) {
  return (
    <div className="filter-bar">
      <input
        type="search"
        aria-label="Search by title"
        placeholder="Search by title…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <div className="tabs">
        {STATUSES.map((s) => (
          <button
            key={s}
            className={`btn ${status === s ? 'active' : ''}`}
            onClick={() => onStatusChange(s)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
