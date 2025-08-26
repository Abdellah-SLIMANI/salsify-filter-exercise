import type {
    Product,
    Property,
    Filter,
    PropertyValue,
    FilterValue,
    OperatorId,
    PropertyType,
} from '../types';

/**
 * Gets the value of a specific property for a product
 */
export const getProductPropertyValue = (
    product: Product,
    propertyId: number
): PropertyValue => {
    const propertyValue = product.property_values.find(
        pv => pv.property_id === propertyId
    );
    return propertyValue ? propertyValue.value : null;
};

/**
 * Evaluates a filter condition against a product property value
 */
export const evaluateFilter = (
    productValue: PropertyValue,
    operatorId: OperatorId,
    filterValue: FilterValue,
    propertyType: PropertyType
): boolean => {
    switch (operatorId) {
        case 'equals':
            if (propertyType === 'number') {
                return (
                    productValue !== null &&
                    productValue !== undefined &&
                    filterValue !== null &&
                    filterValue !== undefined &&
                    parseFloat(String(productValue)) === parseFloat(String(filterValue))
                );
            }
            return productValue === filterValue;

        case 'greater_than':
            return (
                productValue !== null &&
                productValue !== undefined &&
                filterValue !== null &&
                filterValue !== undefined &&
                parseFloat(String(productValue)) > parseFloat(String(filterValue))
            );

        case 'less_than':
            return (
                productValue !== null &&
                productValue !== undefined &&
                filterValue !== null &&
                filterValue !== undefined &&
                parseFloat(String(productValue)) < parseFloat(String(filterValue))
            );

        case 'any':
            return productValue !== null && productValue !== undefined;

        case 'none':
            return productValue === null || productValue === undefined;

        case 'in':
            if (Array.isArray(filterValue)) {
                if (propertyType === 'number') {
                    return filterValue.some(
                        val =>
                            val !== null &&
                            val !== undefined &&
                            productValue !== null &&
                            productValue !== undefined &&
                            parseFloat(String(productValue)) === parseFloat(String(val))
                    );
                }
                return filterValue.includes(productValue);
            }
            return false;

        case 'contains':
            if (
                productValue &&
                filterValue &&
                typeof productValue === 'string' &&
                typeof filterValue === 'string'
            ) {
                return productValue.toLowerCase().includes(filterValue.toLowerCase());
            }
            return false;

        default:
            return false;
    }
};

/**
 * Filters an array of products based on a filter
 */
export const filterProducts = (
    products: Product[],
    filter: Filter
): Product[] => {
    return products.filter(product => {
        const propertyValue = getProductPropertyValue(product, filter.property.id);
        return evaluateFilter(
            propertyValue,
            filter.operator.id,
            filter.value,
            filter.property.type
        );
    });
};

/**
 * Validates if a filter value is valid for the given operator and property
 */
export const isValidFilterValue = (
    value: FilterValue,
    operatorId: OperatorId,
    property: Property | null
): boolean => {
    // Operators that don't require a value
    if (operatorId === 'any' || operatorId === 'none') {
        return true;
    }

    if (!property) {
        return false;
    }

    // "Is any of" operator requires array with at least one value
    if (operatorId === 'in') {
        if (Array.isArray(value)) {
            return value.length > 0 && value.every(v => v !== null && v !== '');
        }
        return false;
    }

    // Other operators require a single non-empty value
    if (value === null || value === undefined || value === '') {
        return false;
    }

    // For number properties, validate that the value is a valid number
    if (property.type === 'number' && typeof value === 'string') {
        return !isNaN(parseFloat(value));
    }

    return true;
};

/**
 * Formats a filter value for display
 */
export const formatFilterValue = (
    value: FilterValue,
    operatorId: OperatorId
): string => {
    if (operatorId === 'any') {
        return 'has any value';
    }

    if (operatorId === 'none') {
        return 'has no value';
    }

    if (Array.isArray(value)) {
        return value.join(', ');
    }

    return String(value || '');
};

/**
 * Formats a filter for display
 */
export const formatFilter = (filter: Filter): string => {
    const operatorText =
        filter.operator.id === 'any' || filter.operator.id === 'none'
            ? ''
            : filter.operator.text.toLowerCase();

    const valueText = formatFilterValue(filter.value, filter.operator.id);

    if (operatorText === '') {
        return `${filter.property.name} ${valueText}`;
    }

    return `${filter.property.name} ${operatorText} ${valueText}`;
};

/**
 * Parses a comma-separated string into an array of values
 */
export const parseMultipleValues = (input: string): string[] => {
    return input
        .split(',')
        .map(v => v.trim())
        .filter(v => v.length > 0);
};

/**
 * Gets the display name for a product (assumes first property is the name)
 */
export const getProductDisplayName = (
    product: Product,
    _properties: Property[]
): string => {
    const nameProperty = getProductPropertyValue(product, 0);
    return nameProperty ? String(nameProperty) : `Product ${product.id}`;
};

/**
 * Gets all property values for a product with their names
 */
export const getProductPropertiesWithNames = (
    product: Product,
    properties: Property[]
): Array<{ name: string; value: PropertyValue; property: Property }> => {
    return product.property_values
        .map(pv => {
            const property = properties.find(p => p.id === pv.property_id);
            return property
                ? {
                    name: property.name,
                    value: pv.value,
                    property,
                }
                : null;
        })
        .filter(Boolean) as Array<{
            name: string;
            value: PropertyValue;
            property: Property;
        }>;
}; 