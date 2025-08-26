import { useState, useMemo, useCallback } from 'react';
import type {
    Product,
    Property,
    Operator,
    Filter,
    FilterValue,
    OperatorId,
    UseFilterReturn,
} from '../types';
import {
    VALID_OPERATORS_BY_TYPE,
    VALUE_LESS_OPERATORS,
    MULTIPLE_VALUE_OPERATORS,
} from '../types';
import { filterProducts, isValidFilterValue } from '../utils/filterUtils';

export const useFilter = (
    products: Product[],
    properties: Property[],
    operators: Operator[]
): UseFilterReturn => {
    // Filter state
    const [filter, setFilter] = useState<Filter | null>(null);
    const [selectedPropertyId, setSelectedPropertyId] = useState<number | null>(
        null
    );
    const [selectedOperatorId, setSelectedOperatorId] = useState<
        OperatorId | null
    >(null);
    const [filterValue, setFilterValue] = useState<FilterValue>(null);

    // Get the currently selected property
    const selectedProperty = useMemo(
        () => properties.find(p => p.id === selectedPropertyId) || null,
        [properties, selectedPropertyId]
    );

    // Get valid operators for the selected property
    const validOperators = useMemo(() => {
        if (!selectedProperty) return [];
        const validOperatorIds = VALID_OPERATORS_BY_TYPE[selectedProperty.type];
        return operators.filter(op => validOperatorIds.includes(op.id));
    }, [selectedProperty, operators]);

    // Get the currently selected operator
    const selectedOperator = useMemo(
        () => operators.find(op => op.id === selectedOperatorId) || null,
        [operators, selectedOperatorId]
    );

    // Check if the current filter configuration is valid
    const isFilterValid = useMemo(() => {
        if (!selectedProperty || !selectedOperator) return false;
        return isValidFilterValue(filterValue, selectedOperator.id, selectedProperty);
    }, [selectedProperty, selectedOperator, filterValue]);

    // Get filtered products
    const filteredProducts = useMemo(() => {
        if (!filter) return products;
        return filterProducts(products, filter);
    }, [products, filter]);

    // Reset dependent state when property changes
    const handlePropertyChange = useCallback((propertyId: number | null) => {
        setSelectedPropertyId(propertyId);
        setSelectedOperatorId(null);
        setFilterValue(null);
    }, []);

    // Reset value when operator changes
    const handleOperatorChange = useCallback((operatorId: OperatorId | null) => {
        setSelectedOperatorId(operatorId);

        // Reset filter value, but set appropriate default for certain operators
        if (operatorId && VALUE_LESS_OPERATORS.includes(operatorId)) {
            setFilterValue(null);
        } else if (operatorId && MULTIPLE_VALUE_OPERATORS.includes(operatorId)) {
            setFilterValue([]);
        } else {
            setFilterValue('');
        }
    }, []);

    // Apply the current filter
    const applyFilter = useCallback(() => {
        if (!selectedProperty || !selectedOperator || !isFilterValid) return;

        const newFilter: Filter = {
            property: selectedProperty,
            operator: selectedOperator,
            value: filterValue,
        };

        setFilter(newFilter);
    }, [selectedProperty, selectedOperator, filterValue, isFilterValid]);

    // Clear the filter and reset all state
    const clearFilter = useCallback(() => {
        setFilter(null);
        setSelectedPropertyId(null);
        setSelectedOperatorId(null);
        setFilterValue(null);
    }, []);

    return {
        filter,
        filteredProducts,
        selectedPropertyId,
        selectedOperatorId,
        filterValue,
        validOperators,
        isFilterValid,
        setSelectedPropertyId: handlePropertyChange,
        setSelectedOperatorId: handleOperatorChange,
        setFilterValue,
        applyFilter,
        clearFilter,
    };
}; 