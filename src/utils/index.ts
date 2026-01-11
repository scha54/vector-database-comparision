// Utility functions for the Vector Database Governance Dashboard
// These will be expanded as needed in subsequent tasks

export const formatComplianceLevel = (level: string): string => {
  return level.charAt(0).toUpperCase() + level.slice(1).toLowerCase();
};

export const getComplianceColor = (level: string): string => {
  switch (level.toLowerCase()) {
    case 'strong':
      return 'text-compliance-strong';
    case 'partial':
      return 'text-compliance-partial';
    case 'weak':
      return 'text-compliance-weak';
    default:
      return 'text-gray-500';
  }
};

// Additional utility functions will be added as needed