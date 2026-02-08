'use client';

import { FilterType } from '@/types/player';
import './filter-buttons.css';

interface FilterButtonsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filters: FilterType[] = ['All', 'Won', 'Lost'];

export default function FilterButtons({
  currentFilter,
  onFilterChange,
}: FilterButtonsProps) {
  return (
    <div className="filter-container">
      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${currentFilter === filter ? 'active' : ''}`}
            onClick={() => onFilterChange(filter)}
          >
            {filter === 'All' && '📊 All Matches'}
            {filter === 'Won' && '✅ Won'}
            {filter === 'Lost' && '❌ Lost'}
          </button>
        ))}
      </div>
    </div>
  );
}
