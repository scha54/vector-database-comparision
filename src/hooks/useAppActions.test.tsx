import React from 'react';
import { render, screen, act, waitFor } from '@testing-library/react';
import { AppProvider } from '../context/AppContext';
import { useAppActions } from './useAppActions';
import { useAppSelectors } from './useAppSelectors';

// Test component to access actions and state
const TestComponent: React.FC = () => {
  const { 
    loadDatabases, 
    setFilters, 
    selectDatabase, 
    addToComparison, 
    removeFromComparison,
    clearComparison,
    clearError,
    openDatabaseDetail,
    closeDatabaseDetail,
    toggleComparison
  } = useAppActions();
  
  const { databases, loading, error, selectedDatabase, comparisonList, filters } = useAppSelectors();
  
  const handleToggleComparison = () => {
    if (databases.length > 0) {
      const isInComparison = comparisonList.some(db => db.id === databases[0].id);
      toggleComparison(databases[0], isInComparison);
    }
  };

  return (
    <div>
      <div data-testid="databases-count">{databases.length}</div>
      <div data-testid="loading">{loading.toString()}</div>
      <div data-testid="error">{error || 'none'}</div>
      <div data-testid="selected-database">{selectedDatabase?.name || 'none'}</div>
      <div data-testid="comparison-count">{comparisonList.length}</div>
      <div data-testid="filter-regions">{filters.regions.join(',') || 'none'}</div>
      
      <button onClick={loadDatabases} data-testid="load-databases">Load Databases</button>
      <button onClick={() => setFilters({ regions: ['US'], deploymentTypes: [], complianceMaturity: [], searchQuery: 'test' })} data-testid="set-filters">Set Filters</button>
      <button onClick={() => databases.length > 0 && selectDatabase(databases[0])} data-testid="select-database">Select Database</button>
      <button onClick={() => databases.length > 0 && addToComparison(databases[0])} data-testid="add-to-comparison">Add to Comparison</button>
      <button onClick={() => databases.length > 0 && removeFromComparison(databases[0].id)} data-testid="remove-from-comparison">Remove from Comparison</button>
      <button onClick={clearComparison} data-testid="clear-comparison">Clear Comparison</button>
      <button onClick={clearError} data-testid="clear-error">Clear Error</button>
      <button onClick={() => databases.length > 0 && openDatabaseDetail(databases[0])} data-testid="open-detail">Open Detail</button>
      <button onClick={closeDatabaseDetail} data-testid="close-detail">Close Detail</button>
      <button onClick={handleToggleComparison} data-testid="toggle-comparison">Toggle Comparison</button>
    </div>
  );
};

describe('useAppActions', () => {
  test('loadDatabases action works correctly', async () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    expect(screen.getByTestId('databases-count')).toHaveTextContent('0');
    expect(screen.getByTestId('loading')).toHaveTextContent('false');

    act(() => {
      screen.getByTestId('load-databases').click();
    });

    // Should show loading state
    expect(screen.getByTestId('loading')).toHaveTextContent('true');

    // Wait for databases to load
    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });

    // Should have loaded databases
    expect(screen.getByTestId('databases-count')).toHaveTextContent('10'); // Based on mock data
  });

  test('setFilters action works correctly', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    act(() => {
      screen.getByTestId('set-filters').click();
    });

    expect(screen.getByTestId('filter-regions')).toHaveTextContent('US');
  });

  test('selectDatabase action works correctly', async () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    // Load databases first
    act(() => {
      screen.getByTestId('load-databases').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });

    act(() => {
      screen.getByTestId('select-database').click();
    });

    expect(screen.getByTestId('selected-database')).not.toHaveTextContent('none');
  });

  test('comparison actions work correctly', async () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    // Load databases first
    act(() => {
      screen.getByTestId('load-databases').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });

    // Add to comparison
    act(() => {
      screen.getByTestId('add-to-comparison').click();
    });

    expect(screen.getByTestId('comparison-count')).toHaveTextContent('1');

    // Remove from comparison
    act(() => {
      screen.getByTestId('remove-from-comparison').click();
    });

    expect(screen.getByTestId('comparison-count')).toHaveTextContent('0');

    // Add again and clear all
    act(() => {
      screen.getByTestId('add-to-comparison').click();
    });

    expect(screen.getByTestId('comparison-count')).toHaveTextContent('1');

    act(() => {
      screen.getByTestId('clear-comparison').click();
    });

    expect(screen.getByTestId('comparison-count')).toHaveTextContent('0');
  });

  test('database detail actions work correctly', async () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    // Load databases first
    act(() => {
      screen.getByTestId('load-databases').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });

    // Open detail
    act(() => {
      screen.getByTestId('open-detail').click();
    });

    expect(screen.getByTestId('selected-database')).not.toHaveTextContent('none');

    // Close detail
    act(() => {
      screen.getByTestId('close-detail').click();
    });

    expect(screen.getByTestId('selected-database')).toHaveTextContent('none');
  });

  test('toggleComparison action works correctly', async () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    // Load databases first
    act(() => {
      screen.getByTestId('load-databases').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });

    // Toggle to add
    act(() => {
      screen.getByTestId('toggle-comparison').click();
    });

    expect(screen.getByTestId('comparison-count')).toHaveTextContent('1');

    // Toggle to remove
    act(() => {
      screen.getByTestId('toggle-comparison').click();
    });

    expect(screen.getByTestId('comparison-count')).toHaveTextContent('0');
  });
});