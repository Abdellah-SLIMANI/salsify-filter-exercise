import React from 'react';
import type { PropertySelectProps } from '../types';

export const PropertySelect: React.FC<PropertySelectProps> = ({
    properties,
    selectedPropertyId,
    onPropertyChange,
    disabled = false,
}) => {
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value;
        onPropertyChange(value === '' ? null : parseInt(value, 10));
    };

    return (
        <div className="form-group">
            <label htmlFor="property-select" className="form-label">
                Property
            </label>
            <select
                id="property-select"
                className="form-control"
                value={selectedPropertyId ?? ''}
                onChange={handleChange}
                disabled={disabled}
                aria-describedby="property-help"
            >
                <option value="">Select a property...</option>
                {properties.map(property => (
                    <option key={property.id} value={property.id}>
                        {property.name}
                    </option>
                ))}
            </select>
            <small id="property-help" className="form-text">
                Choose a product property to filter by
            </small>
        </div>
    );
}; 