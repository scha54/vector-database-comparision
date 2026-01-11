import React, { useEffect } from 'react'
import { useAppSelectors } from '../hooks/useAppSelectors'
import { useAppActions } from '../hooks/useAppActions'
import { DatabaseCard, FilterPanel, DetailModal } from './index'
import { FilterState, VectorDatabase } from '../types'

const Dashboard: React.FC = () => {
  const { 
    databases, 
    filteredDatabases, 
    filters,
    availableFilterOptions,
    selectedDatabase,
    loading, 
    error 
  } = useAppSelectors()
  const { loadDatabases, clearError, selectDatabase, setFilters } = useAppActions()

  // Load databases on component mount
  useEffect(() => {
    if (databases.length === 0 && !loading) {
      loadDatabases()
    }
  }, [databases.length, loading, loadDatabases])

  // Handle error display
  const handleErrorDismiss = () => {
    clearError()
  }

  // Handle database selection
  const handleDatabaseSelect = (database: VectorDatabase) => {
    selectDatabase(database)
  }

  // Handle modal close
  const handleModalClose = () => {
    selectDatabase(null)
  }

  // Handle filter changes
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters)
  }

  // Check if any filters are active
  const hasActiveFilters = 
    filters.regions.length > 0 ||
    filters.deploymentTypes.length > 0 ||
    filters.complianceMaturity.length > 0 ||
    filters.searchQuery.trim().length > 0

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main container with responsive padding */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Header section */}
        <header className="mb-8 sm:mb-10 lg:mb-12">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Vector Database Governance Dashboard
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl">
              Explore data governance and regulatory compliance for vector databases across different regions and deployment models
            </p>
          </div>
        </header>
        
        {/* Error display */}
        {error && (
          <div className="mb-6 sm:mb-8 bg-red-50 border border-red-200 rounded-lg p-4 sm:p-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3 flex-1">
                <h3 className="text-sm font-medium text-red-800">Error loading databases</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    className="bg-red-100 px-3 py-2 rounded-md text-sm font-medium text-red-800 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                    onClick={handleErrorDismiss}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Main content area */}
        <main>
          {loading ? (
            /* Loading state with skeleton */
            <div className="space-y-8">
              <div className="text-center py-12 sm:py-16">
                <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4"></div>
                <p className="text-gray-500 text-lg">Loading databases...</p>
                <p className="text-gray-400 text-sm mt-2">Please wait while we fetch the latest database information</p>
              </div>
              
              {/* Loading skeleton grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                {[...Array(8)].map((_, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-md border border-gray-200 p-6 animate-pulse">
                    <div className="flex items-start space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gray-200 rounded"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-full"></div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6 sm:space-y-8">
              {/* Filter Panel */}
              {databases.length > 0 && (
                <FilterPanel
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  availableOptions={availableFilterOptions}
                />
              )}

              {/* Results summary */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Showing <span className="font-semibold text-gray-900">{filteredDatabases.length}</span> of{' '}
                    <span className="font-semibold text-gray-900">{databases.length}</span> databases
                    {hasActiveFilters && (
                      <span className="ml-2 text-blue-600 text-sm">
                        (filtered)
                      </span>
                    )}
                  </p>
                </div>
                
                <div className="text-sm text-gray-500">
                  {databases.length > 0 && (
                    <span>Last updated: {new Date().toLocaleDateString()}</span>
                  )}
                </div>
              </div>
              
              {/* Database Grid - Responsive with improved spacing */}
              {filteredDatabases.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                  {filteredDatabases.map((database) => (
                    <DatabaseCard
                      key={database.id}
                      database={database}
                      onSelect={handleDatabaseSelect}
                    />
                  ))}
                </div>
              ) : databases.length > 0 ? (
                /* Empty state for filtered results */
                <div className="text-center py-12 sm:py-16 lg:py-20">
                  <div className="mx-auto max-w-md">
                    <svg
                      className="mx-auto h-12 w-12 text-gray-400 mb-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.87 0-5.431 1.517-6.853 3.785M6.343 6.343A8 8 0 0112 4c4.418 0 8 3.582 8 8a7.955 7.955 0 01-.656 3.172l-2.8-2.8a4.978 4.978 0 00.456-2.372 5 5 0 10-9.192 2.64l2.8 2.8z"
                      />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No databases match your criteria</h3>
                    <p className="text-gray-500 mb-6">
                      {hasActiveFilters ? (
                        <>
                          Try adjusting your filters or search terms to find the databases you're looking for.
                          {filters.searchQuery && (
                            <span className="block mt-2 text-sm">
                              No results found for "{filters.searchQuery}"
                            </span>
                          )}
                        </>
                      ) : (
                        'No databases are currently available.'
                      )}
                    </p>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                        onClick={() => {
                          handleFilterChange({
                            regions: [],
                            deploymentTypes: [],
                            complianceMaturity: [],
                            searchQuery: ''
                          })
                        }}
                      >
                        Clear all filters
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* Empty state for no databases */
                <div className="text-center py-12 sm:py-16 lg:py-20">
                  <div className="mx-auto max-w-md">
                    <svg
                      className="mx-auto h-12 w-12 text-gray-400 mb-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8V4a1 1 0 00-1-1H7a1 1 0 00-1 1v1m8 0V4.5"
                      />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No databases available</h3>
                    <p className="text-gray-500">
                      Database information is currently being loaded. Please check back shortly.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Detail Modal */}
      {selectedDatabase && (
        <DetailModal
          database={selectedDatabase}
          isOpen={!!selectedDatabase}
          onClose={handleModalClose}
        />
      )}
    </div>
  )
}

export default Dashboard