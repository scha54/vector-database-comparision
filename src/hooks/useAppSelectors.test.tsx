import React from 'react';
import { render, screen } from '@testing-library/react';
import { AppProvider } from '../context/AppContext';
import { useAppSelectors, filterDatabases } from './useAppSelectors';
import { VectorDatabase, FilterState } from '../types';

// Test component to access selectors
const TestComponent: React.FC = () => {
  const { 
    databases, 
    filteredDatabases, 
    availableFilterOptions, 
    comparisonStatus,
    isInComparison 
  } = useAppSelectors();
  
  return (
    <div>
      <div data-testid="databases-count">{databases.length}</div>
      <div data-testid="filtered-count">{filteredDatabases.length}</div>
      <div data-testid="available-regions">{availableFilterOptions.regions.join(',')}</div>
      <div data-testid="available-deployment-types">{availableFilterOptions.deploymentTypes.join(',')}</div>
      <div data-testid="available-compliance">{availableFilterOptions.complianceMaturity.join(',')}</div>
      <div data-testid="comparison-count">{comparisonStatus.count}</div>
      <div data-testid="comparison-full">{comparisonStatus.isFull.toString()}</div>
      <div data-testid="comparison-empty">{comparisonStatus.isEmpty.toString()}</div>
      <div data-testid="is-in-comparison">{isInComparison('test-db').toString()}</div>
    </div>
  );
};

// Mock database data for testing
const mockDatabases: VectorDatabase[] = [
  {
    id: 'test-db-1',
    name: 'Test Database 1',
    logo: '/test-logo-1.svg',
    description: 'First test database',
    website: 'https://test1.com',
    deployment_models: ['Managed', 'Self-hosted'],
    data_residency: {
      supported: true,
      regions: ['US', 'EU'],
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
      CCPA: 'Partial',
      DPDP_India: 'Weak',
      SOC2_ISO: true,
      HIPAA: 'Partial',
      certifications: ['Test certification']
    },
    advantages: ['Test advantage'],
    disadvantages: ['Test disadvantage'],
    risk_notes: ['Test risk'],
    best_use_cases: ['Test use case'],
    last_updated: '2024-01-15'
  },
  {
    id: 'test-db-2',
    name: 'Test Database 2',
    logo: '/test-logo-2.svg',
    description: 'Second test database',
    website: 'https://test2.com',
    deployment_models: ['Hybrid'],
    data_residency: {
      supported: true,
      regions: ['India'],
      limitations: 'Test limitations',
      data_centers: [{
        region: 'India',
        location: 'Test location',
        certifications: ['Test cert']
      }]
    },
    governance_features: {
      access_controls: 'Basic',
      encryption_at_rest: false,
      encryption_in_transit: true,
      audit_logs: 'Partial',
      data_deletion_support: 'Limited',
      data_lineage: false,
      backup_retention: '7 days',
      incident_response: false
    },
    compliance_alignment: {
      GDPR: 'Weak',
      CCPA: 'Strong',
      DPDP_India: 'Strong',
      SOC2_ISO: false,
      HIPAA: 'Weak',
      certifications: ['Another certification']
    },
    advantages: ['Another advantage'],
    disadvantages: ['Another disadvantage'],
    risk_notes: ['Another risk'],
    best_use_cases: ['Another use case'],
    last_updated: '2024-01-15'
  }
];

describe('useAppSelectors', () => {
  test('provides correct initial selectors', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    expect(screen.getByTestId('databases-count')).toHaveTextContent('0');
    expect(screen.getByTestId('filtered-count')).toHaveTextContent('0');
    expect(screen.getByTestId('comparison-count')).toHaveTextContent('0');
    expect(screen.getByTestId('comparison-empty')).toHaveTextContent('true');
    expect(screen.getByTestId('comparison-full')).toHaveTextContent('false');
  });
});

describe('filterDatabases utility', () => {
  test('filters by region correctly', () => {
    const filters: FilterState = {
      regions: ['US'],
      deploymentTypes: [],
      complianceMaturity: [],
      searchQuery: ''
    };

    const result = filterDatabases(mockDatabases, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('test-db-1');
  });

  test('filters by deployment type correctly', () => {
    const filters: FilterState = {
      regions: [],
      deploymentTypes: ['Hybrid'],
      complianceMaturity: [],
      searchQuery: ''
    };

    const result = filterDatabases(mockDatabases, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('test-db-2');
  });

  test('filters by compliance maturity correctly', () => {
    const filters: FilterState = {
      regions: [],
      deploymentTypes: [],
      complianceMaturity: ['Strong'],
      searchQuery: ''
    };

    const result = filterDatabases(mockDatabases, filters);
    expect(result).toHaveLength(2); // Both databases have at least one 'Strong' compliance rating
  });

  test('filters by compliance maturity with improved logic', () => {
    // Test that the improved compliance filtering works correctly
    const filters: FilterState = {
      regions: [],
      deploymentTypes: [],
      complianceMaturity: ['Weak'],
      searchQuery: ''
    };

    const result = filterDatabases(mockDatabases, filters);
    expect(result).toHaveLength(2); // Both databases have at least one 'Weak' compliance rating
  });

  test('filters by search query correctly', () => {
    const filters: FilterState = {
      regions: [],
      deploymentTypes: [],
      complianceMaturity: [],
      searchQuery: 'First'
    };

    const result = filterDatabases(mockDatabases, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('test-db-1');
  });

  test('combines multiple filters correctly', () => {
    const filters: FilterState = {
      regions: ['US'],
      deploymentTypes: ['Managed'],
      complianceMaturity: ['Strong'],
      searchQuery: ''
    };

    const result = filterDatabases(mockDatabases, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('test-db-1');
  });

  test('returns empty array when no matches', () => {
    const filters: FilterState = {
      regions: ['Global'],
      deploymentTypes: [],
      complianceMaturity: [],
      searchQuery: ''
    };

    const result = filterDatabases(mockDatabases, filters);
    expect(result).toHaveLength(0);
  });

  test('returns all databases when no filters applied', () => {
    const filters: FilterState = {
      regions: [],
      deploymentTypes: [],
      complianceMaturity: [],
      searchQuery: ''
    };

    const result = filterDatabases(mockDatabases, filters);
    expect(result).toHaveLength(2);
  });

  test('handles case-insensitive search correctly', () => {
    const filters: FilterState = {
      regions: [],
      deploymentTypes: [],
      complianceMaturity: [],
      searchQuery: 'FIRST'
    };

    const result = filterDatabases(mockDatabases, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('test-db-1');
  });

  test('searches in both name and description', () => {
    const filters: FilterState = {
      regions: [],
      deploymentTypes: [],
      complianceMaturity: [],
      searchQuery: 'Second'
    };

    const result = filterDatabases(mockDatabases, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('test-db-2');
  });
});