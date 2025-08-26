// Core data types
export type PropertyType = 'string' | 'number' | 'enumerated';

export type OperatorId =
    | 'equals'
    | 'greater_than'
    | 'less_than'
    | 'any'
    | 'none'
    | 'in'
    | 'contains';

// Property value can be string, number, or null/undefined
export type PropertyValue = string | number | null | undefined;

// Filter value can be single value or array for "is any of" operator
export type FilterValue = PropertyValue | PropertyValue[];

// Product interfaces
export interface ProductPropertyValue {
    property_id: number;
    value: PropertyValue;
}

export interface Product {
    id: number;
    property_values: ProductPropertyValue[];
}

// Property interfaces
export interface BaseProperty {
    id: number;
    name: string;
    type: PropertyType;
}

export interface StringProperty extends BaseProperty {
    type: 'string';
}

export interface NumberProperty extends BaseProperty {
    type: 'number';
}

export interface EnumeratedProperty extends BaseProperty {
    type: 'enumerated';
    values: string[];
}

export type Property = StringProperty | NumberProperty | EnumeratedProperty;

// Operator interface
export interface Operator {
    id: OperatorId;
    text: string;
}

// Filter interfaces
export interface Filter {
    property: Property;
    operator: Operator;
    value: FilterValue;
}

// Datastore interface
export interface Datastore {
    products: Product[];
    properties: Property[];
    operators: Operator[];
    getProducts(): Product[];
    getProperties(): Property[];
    getOperators(): Operator[];
}

// Component props interfaces
export interface PropertySelectProps {
    properties: Property[];
    selectedPropertyId: number | null;
    onPropertyChange: (propertyId: number | null) => void;
    disabled?: boolean;
}

export interface OperatorSelectProps {
    operators: Operator[];
    selectedOperatorId: OperatorId | null;
    onOperatorChange: (operatorId: OperatorId | null) => void;
    disabled?: boolean;
}

export interface ValueInputProps {
    property: Property | null;
    operator: Operator | null;
    value: FilterValue;
    onValueChange: (value: FilterValue) => void;
    disabled?: boolean;
}

export interface ProductListProps {
    products: Product[];
    properties: Property[];
}

export interface FilterDisplayProps {
    filter: Filter | null;
    onRemoveFilter: () => void;
}

// Hook interfaces
export interface UseFilterReturn {
    filter: Filter | null;
    filteredProducts: Product[];
    selectedPropertyId: number | null;
    selectedOperatorId: OperatorId | null;
    filterValue: FilterValue;
    validOperators: Operator[];
    isFilterValid: boolean;
    setSelectedPropertyId: (id: number | null) => void;
    setSelectedOperatorId: (id: OperatorId | null) => void;
    setFilterValue: (value: FilterValue) => void;
    applyFilter: () => void;
    clearFilter: () => void;
}

// Utility type guards
export const isEnumeratedProperty = (
    property: Property
): property is EnumeratedProperty => {
    return property.type === 'enumerated';
};

export const isNumberProperty = (
    property: Property
): property is NumberProperty => {
    return property.type === 'number';
};

export const isStringProperty = (
    property: Property
): property is StringProperty => {
    return property.type === 'string';
};

// Operator validation mapping
export const VALID_OPERATORS_BY_TYPE: Record<PropertyType, OperatorId[]> = {
    string: ['equals', 'any', 'none', 'in', 'contains'],
    number: ['equals', 'greater_than', 'less_than', 'any', 'none', 'in'],
    enumerated: ['equals', 'any', 'none', 'in'],
};

// Operators that don't require a value
export const VALUE_LESS_OPERATORS: OperatorId[] = ['any', 'none'];

// Operators that accept multiple values
export const MULTIPLE_VALUE_OPERATORS: OperatorId[] = ['in']; 