import React from 'react';
import { DatabaseCardProps, ComplianceLevel } from '../types';

const DatabaseCard: React.FC<DatabaseCardProps> = ({ 
  database, 
  onSelect, 
  isSelected = false 
}) => {
  // Helper function to get compliance color
  const getComplianceColor = (level: ComplianceLevel): string => {
    switch (level) {
      case 'Strong':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Partial':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Weak':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Unknown':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Helper function to get deployment type badge color
  const getDeploymentBadgeColor = (type: string): string => {
    switch (type) {
      case 'Managed':
        return 'bg-blue-100 text-blue-800';
      case 'Self-hosted':
        return 'bg-purple-100 text-purple-800';
      case 'Hybrid':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Calculate overall governance score based on compliance levels
  const calculateGovernanceScore = (): number => {
    const compliance = database.compliance_alignment;
    const scores = [
      compliance.GDPR,
      compliance.CCPA,
      compliance.DPDP_India,
      compliance.HIPAA
    ];
    
    let totalScore = 0;
    let validScores = 0;
    
    scores.forEach(score => {
      if (score !== 'Unknown') {
        validScores++;
        switch (score) {
          case 'Strong':
            totalScore += 3;
            break;
          case 'Partial':
            totalScore += 2;
            break;
          case 'Weak':
            totalScore += 1;
            break;
        }
      }
    });
    
    // Add SOC2_ISO certification bonus
    if (database.compliance_alignment.SOC2_ISO) {
      totalScore += 1;
      validScores += 0.33; // Partial weight for certification
    }
    
    return validScores > 0 ? Math.round((totalScore / (validScores * 3)) * 100) : 0;
  };

  const governanceScore = calculateGovernanceScore();

  // Get the primary compliance indicator (highest level among major regulations)
  const getPrimaryComplianceLevel = (): ComplianceLevel => {
    const levels = [
      database.compliance_alignment.GDPR,
      database.compliance_alignment.CCPA,
      database.compliance_alignment.DPDP_India
    ];
    
    if (levels.includes('Strong')) return 'Strong';
    if (levels.includes('Partial')) return 'Partial';
    if (levels.includes('Weak')) return 'Weak';
    return 'Unknown';
  };

  const primaryCompliance = getPrimaryComplianceLevel();

  const handleClick = () => {
    onSelect(database);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(database);
    }
  };

  return (
    <div
      className={`
        bg-white rounded-lg shadow-md border-2 transition-all duration-200 cursor-pointer
        hover:shadow-lg hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        ${isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'}
      `}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${database.name}`}
    >
      {/* Header with logo and name */}
      <div className="p-6 pb-4">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <img
              src={database.logo}
              alt={`${database.name} logo`}
              className="w-12 h-12 object-contain"
              onError={(e) => {
                // Fallback to a generic database icon if logo fails to load
                const target = e.target as HTMLImageElement;
                target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJDMTYuNDE4IDIgMjAgNC4yMzkgMjAgN1YxN0MyMCAxOS43NjEgMTYuNDE4IDIyIDEyIDIyQzcuNTgyIDIyIDQgMTkuNzYxIDQgMTdWN0M0IDQuMjM5IDcuNTgyIDIgMTIgMloiIHN0cm9rZT0iIzZCNzI4MCIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxwYXRoIGQ9Ik0yMCA3QzIwIDkuNzYxIDE2LjQxOCAxMiAxMiAxMkM3LjU4MiAxMiA0IDkuNzYxIDQgN00yMCAxMkMyMCAxNC43NjEgMTYuNDE4IDE3IDEyIDE3QzcuNTgyIDE3IDQgMTQuNzYxIDQgMTIiIHN0cm9rZT0iIzZCNzI4MCIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPgo=';
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {database.name}
            </h3>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
              {database.description}
            </p>
          </div>
        </div>
      </div>

      {/* Compliance indicator and governance score */}
      <div className="px-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Compliance:</span>
            <span
              className={`
                inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                ${getComplianceColor(primaryCompliance)}
              `}
            >
              {primaryCompliance}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Score:</span>
            <div className="flex items-center">
              <div className="w-16 bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    governanceScore >= 80 ? 'bg-green-500' :
                    governanceScore >= 60 ? 'bg-yellow-500' :
                    governanceScore >= 40 ? 'bg-orange-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${governanceScore}%` }}
                ></div>
              </div>
              <span className="ml-2 text-sm font-medium text-gray-900">
                {governanceScore}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Deployment type badges */}
      <div className="px-6 pb-6">
        <div className="flex flex-wrap gap-2">
          {database.deployment_models.map((type) => (
            <span
              key={type}
              className={`
                inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                ${getDeploymentBadgeColor(type)}
              `}
            >
              {type}
            </span>
          ))}
        </div>
      </div>

      {/* Footer with additional info */}
      <div className="px-6 py-3 bg-gray-50 rounded-b-lg border-t border-gray-100">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>
            {database.data_residency.regions.length} region{database.data_residency.regions.length !== 1 ? 's' : ''}
          </span>
          <span>
            Updated {new Date(database.last_updated).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DatabaseCard;