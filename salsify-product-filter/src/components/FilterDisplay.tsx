import React from 'react';
import type { FilterDisplayProps } from '../types';
import { formatFilter } from '../utils/filterUtils';

export const FilterDisplay: React.FC<FilterDisplayProps> = ({
    filter,
    onRemoveFilter,
}) => {
    if (!filter) {
        return null;
    }

    return (
        <div className="active-filter" data-testid="active-filter">
            <span className="filter-text">{formatFilter(filter)}</span>
            <button
                type="button"
                className="btn-remove"
                onClick={onRemoveFilter}
                aria-label="Remove filter"
                title="Remove filter"
            >
                ×
            </button>
        </div>
    );
}; 