// TaskFilter.js
import React from 'react';

const statuses = ['All', 'Doing', 'Done'];

function TaskFilter({ filter, setFilter }) {
  const handleChange = (e) => {
    setFilter(e.target.value);
  };

  return (
    <div className="task-filter-container">
      <select value={filter} onChange={handleChange} className="task-filter-select">
        {statuses.map(status => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
    </div>
  );
}

export default TaskFilter;