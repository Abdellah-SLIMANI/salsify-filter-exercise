import React from 'react';
import { datastore } from './data/datastore';
import { useFilter } from './hooks/useFilter';
import { PropertySelect } from './components/PropertySelect';
import { OperatorSelect } from './components/OperatorSelect';
import { ValueInput } from './components/ValueInput';
import { FilterDisplay } from './components/FilterDisplay';
import { ProductList } from './components/ProductList';
import './App.css';

const App: React.FC = () => {
  const products = datastore.getProducts();
  const properties = datastore.getProperties();
  const operators = datastore.getOperators();

  const {
    filter,
    filteredProducts,
    selectedPropertyId,
    selectedOperatorId,
    filterValue,
    validOperators,
    isFilterValid,
    setSelectedPropertyId,
    setSelectedOperatorId,
    setFilterValue,
    applyFilter,
    clearFilter,
  } = useFilter(products, properties, operators);

  const selectedProperty = properties.find(p => p.id === selectedPropertyId) || null;
  const selectedOperator = operators.find(op => op.id === selectedOperatorId) || null;

  return (
    <div className="app">
      <main className="app-main">
        {/* Filter Section */}
        <section className="filter-section">
          <h2>Filter Products</h2>

          <div className="filter-form">
            <div className="filter-row">
              <PropertySelect
                properties={properties}
                selectedPropertyId={selectedPropertyId}
                onPropertyChange={setSelectedPropertyId}
              />

              <OperatorSelect
                operators={validOperators}
                selectedOperatorId={selectedOperatorId}
                onOperatorChange={setSelectedOperatorId}
                disabled={!selectedProperty}
              />

              <ValueInput
                property={selectedProperty}
                operator={selectedOperator}
                value={filterValue}
                onValueChange={setFilterValue}
                disabled={!selectedOperator}
              />
            </div>

            <div className="filter-buttons">
              <button
                type="button"
                className="btn btn-primary"
                onClick={applyFilter}
                disabled={!isFilterValid}
              >
                Apply Filter
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={clearFilter}
              >
                Clear Filter
              </button>
            </div>
          </div>

          <FilterDisplay filter={filter} onRemoveFilter={clearFilter} />
        </section>

        {/* Results Section */}
        <section className="results-section">
          <div className="results-header">
            <h2>Products</h2>
            <span className="product-count" data-testid="product-count">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            </span>
          </div>

          <ProductList products={filteredProducts} properties={properties} />
        </section>
      </main>
    </div>
  );
};

export default App;
