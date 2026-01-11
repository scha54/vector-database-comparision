import { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { VectorDatabase, FilterState, Region, DeploymentType, ComplianceLevel } from '../types';

// Custom hook for filtered database lists and state selectors
export const useAppSelectors = () => {
  const { state } = useAppContext();

  // Selector for filtered databases based on current filter state
  const filteredDatabases = useMemo(() => {
    return filterDatabases(state.databases, state.filters);
  }, [state.databases, state.filters]);

  // Selector for available filter options based on current database catalog
  const availableFilterOptions = useMemo(() => {
    const regions = new Set<Region>();
    const deploymentTypes = new Set<DeploymentType>();
    const complianceMaturity = new Set<ComplianceLevel>();

    state.databases.forEach((db: VectorDatabase) => {
      // Collect regions from data residency
      db.data_residency.regions.forEach((region: Region) => regions.add(region));
      
      // Collect deployment types
      db.deployment_models.forEach((type: DeploymentType) => deploymentTypes.add(type));
      
      // Collect compliance maturity levels from specific compliance alignments
      const complianceValues = [
        db.compliance_alignment.GDPR,
        db.compliance_alignment.CCPA,
        db.compliance_alignment.DPDP_India,
        db.compliance_alignment.HIPAA
      ];
      
      complianceValues.forEach(level => {
        if (typeof level === 'string' && level !== 'Unknown') {
          complianceMaturity.add(level as ComplianceLevel);
        }
      });
    });

    return {
      regions: Array.from(regions).sort(),
      deploymentTypes: Array.from(deploymentTypes).sort(),
      complianceMaturity: Array.from(complianceMaturity).sort()
    };
  }, [state.databases]);

  // Selector for databases in comparison list
  const comparisonDatabases = useMemo(() => {
    return state.comparisonList;
  }, [state.comparisonList]);

  // Selector to check if a database is in comparison list
  const isInComparison = useMemo(() => {
    return (databaseId: string) => {
      return state.comparisonList.some((db: VectorDatabase) => db.id === databaseId);
    };
  }, [state.comparisonList]);

  // Selector for comparison list status
  const comparisonStatus = useMemo(() => {
    return {
      count: state.comparisonList.length,
      isFull: state.comparisonList.length >= 4,
      isEmpty: state.comparisonList.length === 0
    };
  }, [state.comparisonList]);

  return {
    // State selectors
    databases: state.databases,
    filteredDatabases,
    selectedDatabase: state.selectedDatabase,
    comparisonDatabases,
    filters: state.filters,
    loading: state.loading,
    error: state.error,
    
    // Computed selectors
    availableFilterOptions,
    isInComparison,
    comparisonStatus
  };
};

// Utility function to filter databases based on filter state
export const filterDatabases = (databases: VectorDatabase[], filters: FilterState): VectorDatabase[] => {
  return databases.filter(database => {
    // Region filter
    if (filters.regions.length > 0) {
      const hasMatchingRegion = filters.regions.some(region => 
        database.data_residency.regions.includes(region)
      );
      if (!hasMatchingRegion) return false;
    }

    // Deployment type filter
    if (filters.deploymentTypes.length > 0) {
      const hasMatchingDeployment = filters.deploymentTypes.some(type => 
        database.deployment_models.includes(type)
      );
      if (!hasMatchingDeployment) return false;
    }

    // Compliance maturity filter
    if (filters.complianceMaturity.length > 0) {
      // Extract only the ComplianceLevel values, excluding boolean SOC2_ISO and certifications array
      const complianceValues = [
        database.compliance_alignment.GDPR,
        database.compliance_alignment.CCPA,
        database.compliance_alignment.DPDP_India,
        database.compliance_alignment.HIPAA
      ].filter((value): value is ComplianceLevel => 
        typeof value === 'string' && value !== 'Unknown'
      );
      
      const hasMatchingCompliance = filters.complianceMaturity.some(level => 
        complianceValues.includes(level)
      );
      if (!hasMatchingCompliance) return false;
    }

    // Search query filter (case-insensitive search in name and description)
    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase().trim();
      const matchesName = database.name.toLowerCase().includes(query);
      const matchesDescription = database.description.toLowerCase().includes(query);
      if (!matchesName && !matchesDescription) return false;
    }

    return true;
  });
};

// Utility function to create filter update helpers
export const createFilterHelpers = (currentFilters: FilterState) => {
  return {
    // Toggle region filter
    toggleRegion: (region: Region): FilterState => {
      const regions = currentFilters.regions.includes(region)
        ? currentFilters.regions.filter(r => r !== region)
        : [...currentFilters.regions, region];
      return { ...currentFilters, regions };
    },

    // Toggle deployment type filter
    toggleDeploymentType: (type: DeploymentType): FilterState => {
      const deploymentTypes = currentFilters.deploymentTypes.includes(type)
        ? currentFilters.deploymentTypes.filter(t => t !== type)
        : [...currentFilters.deploymentTypes, type];
      return { ...currentFilters, deploymentTypes };
    },

    // Toggle compliance maturity filter
    toggleComplianceMaturity: (level: ComplianceLevel): FilterState => {
      const complianceMaturity = currentFilters.complianceMaturity.includes(level)
        ? currentFilters.complianceMaturity.filter(l => l !== level)
        : [...currentFilters.complianceMaturity, level];
      return { ...currentFilters, complianceMaturity };
    },

    // Update search query
    updateSearchQuery: (query: string): FilterState => {
      return { ...currentFilters, searchQuery: query };
    },

    // Clear all filters
    clearAllFilters: (): FilterState => {
      return {
        regions: [],
        deploymentTypes: [],
        complianceMaturity: [],
        searchQuery: ''
      };
    }
  };
};