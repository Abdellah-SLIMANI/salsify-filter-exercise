import React from 'react';
import type { ValueInputProps } from '../types';
import {
    isEnumeratedProperty,
    isNumberProperty,
    VALUE_LESS_OPERATORS,
    MULTIPLE_VALUE_OPERATORS,
} from '../types';
import { parseMultipleValues } from '../utils/filterUtils';

export const ValueInput: React.FC<ValueInputProps> = ({
    property,
    operator,
    value,
    onValueChange,
    disabled = false,
}) => {
    if (!property || !operator) {
        return (
            <div className="form-group">
                <label className="form-label">Value</label>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Select property and operator first"
                    disabled
                />
            </div>
        );
    }

    // Operators that don't require a value
    if (VALUE_LESS_OPERATORS.includes(operator.id)) {
        return (
            <div className="form-group">
                <label className="form-label">Value</label>
                <div className="form-control-static">
                    No value required for this operator
                </div>
            </div>
        );
    }

    // Multiple value input for "Is any of" operator
    if (MULTIPLE_VALUE_OPERATORS.includes(operator.id)) {
        if (isEnumeratedProperty(property)) {
            return (
                <div className="form-group">
                    <label className="form-label">Values</label>
                    <div className="enumerated-values" role="group" aria-label="Select values">
                        {property.values.map(enumValue => (
                            <div key={enumValue} className="enumerated-option">
                                <input
                                    type="checkbox"
                                    id={`enum-${enumValue}`}
                                    checked={Array.isArray(value) && value.includes(enumValue)}
                                    onChange={e => {
                                        const currentValues = Array.isArray(value) ? value : [];
                                        if (e.target.checked) {
                                            onValueChange([...currentValues, enumValue]);
                                        } else {
                                            onValueChange(
                                                currentValues.filter(v => v !== enumValue)
                                            );
                                        }
                                    }}
                                    disabled={disabled}
                                />
                                <label htmlFor={`enum-${enumValue}`}>{enumValue}</label>
                            </div>
                        ))}
                    </div>
                </div>
            );
        } else {
            return (
                <div className="form-group">
                    <label htmlFor="multiple-values-input" className="form-label">
                        Values
                    </label>
                    <textarea
                        id="multiple-values-input"
                        className="form-control"
                        placeholder="Enter multiple values separated by commas..."
                        value={Array.isArray(value) ? value.join(', ') : ''}
                        onChange={e => {
                            const values = parseMultipleValues(e.target.value);
                            onValueChange(values);
                        }}
                        disabled={disabled}
                        rows={3}
                    />
                    <small className="form-text">
                        Separate multiple values with commas
                    </small>
                </div>
            );
        }
    }

    // Single value inputs
    if (isEnumeratedProperty(property)) {
        return (
            <div className="form-group">
                <label htmlFor="enumerated-select" className="form-label">
                    Value
                </label>
                <select
                    id="enumerated-select"
                    className="form-control"
                    value={typeof value === 'string' ? value : ''}
                    onChange={e => onValueChange(e.target.value)}
                    disabled={disabled}
                >
                    <option value="">Select a value...</option>
                    {property.values.map(enumValue => (
                        <option key={enumValue} value={enumValue}>
                            {enumValue}
                        </option>
                    ))}
                </select>
            </div>
        );
    }

    // Regular text/number input
    const inputType = isNumberProperty(property) ? 'number' : 'text';
    const placeholder = isNumberProperty(property)
        ? 'Enter a number...'
        : 'Enter value...';

    return (
        <div className="form-group">
            <label htmlFor="value-input" className="form-label">
                Value
            </label>
            <input
                id="value-input"
                type={inputType}
                className="form-control"
                placeholder={placeholder}
                value={typeof value === 'string' || typeof value === 'number' ? value : ''}
                onChange={e => {
                    const newValue = e.target.value;
                    onValueChange(
                        inputType === 'number' && newValue !== ''
                            ? parseFloat(newValue)
                            : newValue
                    );
                }}
                disabled={disabled}
            />
        </div>
    );
}; 