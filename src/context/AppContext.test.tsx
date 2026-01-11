import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { AppProvider, useAppContext } from './AppContext';
import { VectorDatabase } from '../types';

// Test component to access context
const TestComponent: React.FC = () => {
  const { state, dispatch } = useAppContext();
  
  const handleLoadDatabases = () => {
    const mockDatabase: VectorDatabase = {
      id: 'test-db',
      name: 'Test Database',
      logo: '/test-logo.svg',
      description: 'Test database for state management',
      website: 'https://test.com',
      deployment_models: ['Managed'],
      data_residency: {
        supported: true,
        regions: ['US'],
        limitations: 'Test limitations',
        data_centers: [{
          region: 'US',
          location: 'Test location',
          certifications: ['Test cert']
        }]
      },
      governance_features: {
        access_controls: 'Enterprise',
        encryption_at_rest: true,
        encryption_in_transit: true,
        audit_logs: 'Full',
        data_deletion_support: 'Strong',
        data_lineage: true,
        backup_retention: '30 days',
        incident_response: true
      },
      compliance_alignment: {
        GDPR: 'Strong',
        CCPA: 'Strong',
        DPDP_India: 'Partial',
        SOC2_ISO: true,
        HIPAA: 'Partial',
        certifications: ['Test certification']
      },
      advantages: ['Test advantage'],
      disadvantages: ['Test disadvantage'],
      risk_notes: ['Test risk'],
      best_use_cases: ['Test use case'],
      last_updated: '2024-01-15'
    };

    dispatch({ type: 'LOAD_DATABASES_SUCCESS', payload: [mockDatabase] });
  };

  const handleSetFilters = () => {
    dispatch({ 
      type: 'SET_FILTERS', 
      payload: { 
        regions: ['US'], 
        deploymentTypes: ['Managed'], 
        complianceMaturity: ['Strong'], 
        searchQuery: 'test' 
      } 
    });
  };

  const handleSelectDatabase = () => {
    if (state.databases.length > 0) {
      dispatch({ type: 'SELECT_DATABASE', payload: state.databases[0] });
    }
  };

  const handleAddToComparison = () => {
    if (state.databases.length > 0) {
      dispatch({ type: 'ADD_TO_COMPARISON', payload: state.databases[0] });
    }
  };

  return (
    <div>
      <div data-testid="database-count">{state.databases.length}</div>
      <div data-testid="loading">{state.loading.toString()}</div>
      <div data-testid="error">{state.error || 'none'}</div>
      <div data-testid="selected-database">{state.selectedDatabase?.name || 'none'}</div>
      <div data-testid="comparison-count">{state.comparisonList.length}</div>
      <div data-testid="filter-regions">{state.filters.regions.join(',') || 'none'}</div>
      <div data-testid="filter-search">{state.filters.searchQuery || 'none'}</div>
      
      <button onClick={handleLoadDatabases} data-testid="load-databases">Load Databases</button>
      <button onClick={handleSetFilters} data-testid="set-filters">Set Filters</button>
      <button onClick={handleSelectDatabase} data-testid="select-database">Select Database</button>
      <button onClick={handleAddToComparison} data-testid="add-to-comparison">Add to Comparison</button>
    </div>
  );
};

describe('AppContext', () => {
  test('provides initial state', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    expect(screen.getByTestId('database-count')).toHaveTextContent('0');
    expect(screen.getByTestId('loading')).toHaveTextContent('false');
    expect(screen.getByTestId('error')).toHaveTextContent('none');
    expect(screen.getByTestId('selected-database')).toHaveTextContent('none');
    expect(screen.getByTestId('comparison-count')).toHaveTextContent('0');
    expect(screen.getByTestId('filter-regions')).toHaveTextContent('none');
    expect(screen.getByTestId('filter-search')).toHaveTextContent('none');
  });

  test('handles LOAD_DATABASES_SUCCESS action', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    act(() => {
      screen.getByTestId('load-databases').click();
    });

    expect(screen.getByTestId('database-count')).toHaveTextContent('1');
  });

  test('handles SET_FILTERS action', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    act(() => {
      screen.getByTestId('set-filters').click();
    });

    expect(screen.getByTestId('filter-regions')).toHaveTextContent('US');
    expect(screen.getByTestId('filter-search')).toHaveTextContent('test');
  });

  test('handles SELECT_DATABASE action', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    act(() => {
      screen.getByTestId('load-databases').click();
    });

    act(() => {
      screen.getByTestId('select-database').click();
    });

    expect(screen.getByTestId('selected-database')).toHaveTextContent('Test Database');
  });

  test('handles ADD_TO_COMPARISON action', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    act(() => {
      screen.getByTestId('load-databases').click();
    });

    act(() => {
      screen.getByTestId('add-to-comparison').click();
    });

    expect(screen.getByTestId('comparison-count')).toHaveTextContent('1');
  });

  test('throws error when used outside provider', () => {
    // Suppress console.error for this test
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    expect(() => {
      render(<TestComponent />);
    }).toThrow('useAppContext must be used within an AppProvider');
    
    consoleSpy.mockRestore();
  });
});