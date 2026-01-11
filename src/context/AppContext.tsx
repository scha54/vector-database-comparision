import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, FilterState, VectorDatabase } from '../types';

// Initial filter state
const initialFilterState: FilterState = {
  regions: [],
  deploymentTypes: [],
  complianceMaturity: [],
  searchQuery: ''
};

// Initial app state
const initialAppState: AppState = {
  databases: [],
  filters: initialFilterState,
  selectedDatabase: null,
  comparisonList: [],
  loading: false,
  error: null
};

// Action types
export type AppAction =
  | { type: 'LOAD_DATABASES_START' }
  | { type: 'LOAD_DATABASES_SUCCESS'; payload: VectorDatabase[] }
  | { type: 'LOAD_DATABASES_ERROR'; payload: string }
  | { type: 'SET_FILTERS'; payload: FilterState }
  | { type: 'SELECT_DATABASE'; payload: VectorDatabase | null }
  | { type: 'ADD_TO_COMPARISON'; payload: VectorDatabase }
  | { type: 'REMOVE_FROM_COMPARISON'; payload: string }
  | { type: 'CLEAR_COMPARISON' }
  | { type: 'CLEAR_ERROR' };

// Reducer function
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'LOAD_DATABASES_START':
      return {
        ...state,
        loading: true,
        error: null
      };

    case 'LOAD_DATABASES_SUCCESS':
      return {
        ...state,
        databases: action.payload,
        loading: false,
        error: null
      };

    case 'LOAD_DATABASES_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    case 'SET_FILTERS':
      return {
        ...state,
        filters: action.payload
      };

    case 'SELECT_DATABASE':
      return {
        ...state,
        selectedDatabase: action.payload
      };

    case 'ADD_TO_COMPARISON':
      // Prevent duplicates and limit to reasonable number (e.g., 4 databases)
      if (state.comparisonList.find(db => db.id === action.payload.id)) {
        return state;
      }
      if (state.comparisonList.length >= 4) {
        return state;
      }
      return {
        ...state,
        comparisonList: [...state.comparisonList, action.payload]
      };

    case 'REMOVE_FROM_COMPARISON':
      return {
        ...state,
        comparisonList: state.comparisonList.filter(db => db.id !== action.payload)
      };

    case 'CLEAR_COMPARISON':
      return {
        ...state,
        comparisonList: []
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };

    default:
      return state;
  }
};

// Context type
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialAppState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};