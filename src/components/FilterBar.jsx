const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Done' },
];

export default function FilterBar({
  filter,
  onFilterChange,
  counts,
  query,
  onQueryChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-tabs" role="group" aria-label="Filter tasks">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={filter === value ? 'tab is-selected' : 'tab'}
            aria-pressed={filter === value}
            onClick={() => onFilterChange(value)}
          >
            {label} ({counts[value]})
          </button>
        ))}
      </div>

      <div className="filter-tools">
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search tasks"
          aria-label="Search tasks"
        />
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort tasks"
        >
          <option value="newest">Newest first</option>
          <option value="priority">By priority</option>
          <option value="due">By due date</option>
        </select>
      </div>
    </div>
  );
}
