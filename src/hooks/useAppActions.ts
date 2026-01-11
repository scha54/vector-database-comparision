import { useCallback } from 'react';
import { useAppContext } from '../context/AppContext';
import { VectorDatabase, FilterState } from '../types';
import { vectorDatabases } from '../data';

// Custom hook for app actions
export const useAppActions = () => {
  const { dispatch } = useAppContext();

  // Load databases action
  const loadDatabases = useCallback(async () => {
    dispatch({ type: 'LOAD_DATABASES_START' });
    
    try {
      // Simulate async loading (in a real app, this would be an API call)
      await new Promise(resolve => setTimeout(resolve, 100));
      dispatch({ type: 'LOAD_DATABASES_SUCCESS', payload: vectorDatabases });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load databases';
      dispatch({ type: 'LOAD_DATABASES_ERROR', payload: errorMessage });
    }
  }, [dispatch]);

  // Set filters action
  const setFilters = useCallback((filters: FilterState) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  }, [dispatch]);

  // Select database action
  const selectDatabase = useCallback((database: VectorDatabase | null) => {
    dispatch({ type: 'SELECT_DATABASE', payload: database });
  }, [dispatch]);

  // Add database to comparison action
  const addToComparison = useCallback((database: VectorDatabase) => {
    dispatch({ type: 'ADD_TO_COMPARISON', payload: database });
  }, [dispatch]);

  // Remove database from comparison action
  const removeFromComparison = useCallback((databaseId: string) => {
    dispatch({ type: 'REMOVE_FROM_COMPARISON', payload: databaseId });
  }, [dispatch]);

  // Clear comparison list action
  const clearComparison = useCallback(() => {
    dispatch({ type: 'CLEAR_COMPARISON' });
  }, [dispatch]);

  // Clear error action
  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, [dispatch]);

  // Combined action to open database detail view
  const openDatabaseDetail = useCallback((database: VectorDatabase) => {
    selectDatabase(database);
  }, [selectDatabase]);

  // Combined action to close database detail view
  const closeDatabaseDetail = useCallback(() => {
    selectDatabase(null);
  }, [selectDatabase]);

  // Toggle database in comparison list
  const toggleComparison = useCallback((database: VectorDatabase, isCurrentlyInComparison: boolean) => {
    if (isCurrentlyInComparison) {
      removeFromComparison(database.id);
    } else {
      addToComparison(database);
    }
  }, [addToComparison, removeFromComparison]);

  return {
    // Basic actions
    loadDatabases,
    setFilters,
    selectDatabase,
    addToComparison,
    removeFromComparison,
    clearComparison,
    clearError,
    
    // Convenience actions
    openDatabaseDetail,
    closeDatabaseDetail,
    toggleComparison
  };
};