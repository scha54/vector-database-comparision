import React from 'react';
import { Search, X, Filter } from 'lucide-react';
import { FilterPanelProps, Region, DeploymentType, ComplianceLevel } from '../types';
import { createFilterHelpers } from '../hooks/useAppSelectors';

const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFilterChange,
  availableOptions
}) => {
  const filterHelpers = createFilterHelpers(filters);

  // Handle region filter toggle
  const handleRegionToggle = (region: Region) => {
    onFilterChange(filterHelpers.toggleRegion(region));
  };

  // Handle deployment type filter toggle
  const handleDeploymentTypeToggle = (type: DeploymentType) => {
    onFilterChange(filterHelpers.toggleDeploymentType(type));
  };

  // Handle compliance maturity filter toggle
  const handleComplianceMaturityToggle = (level: ComplianceLevel) => {
    onFilterChange(filterHelpers.toggleComplianceMaturity(level));
  };

  // Handle search query change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange(filterHelpers.updateSearchQuery(event.target.value));
  };

  // Handle clear all filters
  const handleClearFilters = () => {
    onFilterChange(filterHelpers.clearAllFilters());
  };

  // Check if any filters are active
  const hasActiveFilters = 
    filters.regions.length > 0 ||
    filters.deploymentTypes.length > 0 ||
    filters.complianceMaturity.length > 0 ||
    filters.searchQuery.trim().length > 0;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors"
            aria-label="Clear all filters"
          >
            <X className="h-4 w-4" />
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Search Input */}
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
            Search Databases
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              id="search"
              type="text"
              value={filters.searchQuery}
              onChange={handleSearchChange}
              placeholder="Search by database name or description..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              aria-describedby="search-help"
            />
          </div>
          <p id="search-help" className="mt-1 text-xs text-gray-500">
            Search across database names and descriptions
          </p>
        </div>

        {/* Region Filters */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Regulatory Regions</h3>
          <div className="space-y-2">
            {availableOptions.regions.map((region) => (
              <label key={region} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.regions.includes(region)}
                  onChange={() => handleRegionToggle(region)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  aria-describedby={`region-${region}-help`}
                />
                <span className="ml-2 text-sm text-gray-700">{region}</span>
                <span 
                  id={`region-${region}-help`} 
                  className="ml-2 text-xs text-gray-500"
                >
                  {getRegionDescription(region)}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Deployment Type Filters */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Deployment Types</h3>
          <div className="space-y-2">
            {availableOptions.deploymentTypes.map((type) => (
              <label key={type} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.deploymentTypes.includes(type)}
                  onChange={() => handleDeploymentTypeToggle(type)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  aria-describedby={`deployment-${type}-help`}
                />
                <span className="ml-2 text-sm text-gray-700">{type}</span>
                <span 
                  id={`deployment-${type}-help`} 
                  className="ml-2 text-xs text-gray-500"
                >
                  {getDeploymentTypeDescription(type)}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Compliance Maturity Filters */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Compliance Maturity</h3>
          <div className="space-y-2">
            {availableOptions.complianceMaturity.map((level) => (
              <label key={level} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.complianceMaturity.includes(level)}
                  onChange={() => handleComplianceMaturityToggle(level)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  aria-describedby={`compliance-${level}-help`}
                />
                <div className="ml-2 flex items-center gap-2">
                  <span className="text-sm text-gray-700">{level}</span>
                  <div className={`w-3 h-3 rounded-full ${getComplianceLevelColor(level)}`} />
                </div>
                <span 
                  id={`compliance-${level}-help`} 
                  className="ml-2 text-xs text-gray-500"
                >
                  {getComplianceLevelDescription(level)}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper function to get region descriptions
const getRegionDescription = (region: Region): string => {
  switch (region) {
    case 'EU':
      return 'GDPR compliance';
    case 'US':
      return 'CCPA/CPRA compliance';
    case 'India':
      return 'DPDP Act compliance';
    case 'Global':
      return 'International standards';
    default:
      return '';
  }
};

// Helper function to get deployment type descriptions
const getDeploymentTypeDescription = (type: DeploymentType): string => {
  switch (type) {
    case 'Managed':
      return 'Cloud-hosted service';
    case 'Self-hosted':
      return 'On-premises deployment';
    case 'Hybrid':
      return 'Mixed deployment options';
    default:
      return '';
  }
};

// Helper function to get compliance level descriptions
const getComplianceLevelDescription = (level: ComplianceLevel): string => {
  switch (level) {
    case 'Strong':
      return 'High compliance readiness';
    case 'Partial':
      return 'Some compliance features';
    case 'Weak':
      return 'Limited compliance support';
    default:
      return '';
  }
};

// Helper function to get compliance level colors
const getComplianceLevelColor = (level: ComplianceLevel): string => {
  switch (level) {
    case 'Strong':
      return 'bg-green-500';
    case 'Partial':
      return 'bg-yellow-500';
    case 'Weak':
      return 'bg-red-500';
    default:
      return 'bg-gray-400';
  }
};

export default FilterPanel;