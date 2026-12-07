function SearchFilter({ search, onSearchChange, department, onDepartmentChange, departments }) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search by name"
      />
      <select
        value={department}
        onChange={(e) => onDepartmentChange(e.target.value)}
        aria-label="Filter by department"
      >
        <option value="">All departments</option>
        {departments.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchFilter;
