import React from 'react';
import type { OperatorSelectProps } from '../types';

export const OperatorSelect: React.FC<OperatorSelectProps> = ({
    operators,
    selectedOperatorId,
    onOperatorChange,
    disabled = false,
}) => {
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value;
        onOperatorChange(value === '' ? null : (value as any));
    };

    return (
        <div className="form-group">
            <label htmlFor="operator-select" className="form-label">
                Operator
            </label>
            <select
                id="operator-select"
                className="form-control"
                value={selectedOperatorId ?? ''}
                onChange={handleChange}
                disabled={disabled}
                aria-describedby="operator-help"
            >
                <option value="">Select an operator...</option>
                {operators.map(operator => (
                    <option key={operator.id} value={operator.id}>
                        {operator.text}
                    </option>
                ))}
            </select>
            <small id="operator-help" className="form-text">
                Choose how to compare the property value
            </small>
        </div>
    );
}; 