import React from 'react';
import type { ProductListProps } from '../types';

export const ProductList: React.FC<ProductListProps> = ({
    products,
    properties,
}) => {
    if (products.length === 0) {
        return (
            <div className="no-results" data-testid="no-results">
                <p>No products match the current filter criteria.</p>
                <p>Try adjusting your filter or clearing it to see all products.</p>
            </div>
        );
    }

    // Get all unique properties that exist in the products for table headers
    const allPropertyIds = new Set<number>();
    products.forEach(product => {
        product.property_values.forEach(pv => {
            allPropertyIds.add(pv.property_id);
        });
    });

    const tableProperties = Array.from(allPropertyIds)
        .map(id => properties.find(p => p.id === id))
        .filter(Boolean)
        .sort((a, b) => a!.id - b!.id); // Sort by ID to maintain consistent order

    return (
        <div className="products-table-container" data-testid="products-list">
            <table className="products-table">
                <thead>
                    <tr>
                        {tableProperties.map(property => (
                            <th key={property!.id} className="table-header">
                                {property!.name}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => {
                        const productPropertiesMap = new Map(
                            product.property_values.map(pv => [pv.property_id, pv.value])
                        );

                        return (
                            <tr key={product.id} className="table-row" data-testid={`product-${product.id}`}>
                                {tableProperties.map(property => {
                                    const value = productPropertiesMap.get(property!.id);
                                    return (
                                        <td key={property!.id} className="table-cell">
                                            {value !== null && value !== undefined ? String(value) : '—'}
                                        </td>
                                    );
                                })}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}; 