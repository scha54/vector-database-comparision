// Core type definitions for the Vector Database Governance Dashboard

// Utility types for regions, compliance levels, and deployment types
export type DeploymentType = 'Managed' | 'Self-hosted' | 'Hybrid';
export type Region = 'EU' | 'US' | 'India' | 'Global';
export type ComplianceLevel = 'Strong' | 'Partial' | 'Weak' | 'Unknown';
export type AuditLogLevel = 'Full' | 'Partial' | 'None';
export type DeletionSupport = 'Strong' | 'Limited' | 'None';
export type AccessControlLevel = 'Enterprise' | 'Basic' | 'None';
export type RiskLevel = 'Low' | 'Medium' | 'High';

// Data Center interface
export interface DataCenter {
  region: Region;
  location: string;
  certifications: string[];
}

// Data Residency interface
export interface DataResidency {
  supported: boolean;
  regions: Region[];
  limitations: string;
  data_centers: DataCenter[];
}

// Governance Features interface
export interface GovernanceFeatures {
  access_controls: AccessControlLevel;
  encryption_at_rest: boolean;
  encryption_in_transit: boolean;
  audit_logs: AuditLogLevel;
  data_deletion_support: DeletionSupport;
  data_lineage: boolean;
  backup_retention: string;
  incident_response: boolean;
}

// Compliance Alignment interface
export interface ComplianceAlignment {
  GDPR: ComplianceLevel;
  CCPA: ComplianceLevel;
  DPDP_India: ComplianceLevel;
  SOC2_ISO: boolean;
  HIPAA: ComplianceLevel;
  certifications: string[];
}

// Regional Compliance interface
export interface RegionalCompliance {
  region: Region;
  regulation: string;
  compliance_level: ComplianceLevel;
  key_requirements: string[];
  gaps: string[];
  deployment_recommendations: string[];
  data_residency_notes: string;
  cross_border_restrictions: string[];
}

// Risk Assessment interface
export interface RiskAssessment {
  deployment_risks: {
    managed: RiskLevel;
    self_hosted: RiskLevel;
    hybrid: RiskLevel;
  };
  data_localization_risks: string[];
  vendor_lock_in_risk: RiskLevel;
  metadata_leakage_risk: RiskLevel;
  recommended_safeguards: string[];
}

// Main VectorDatabase interface
export interface VectorDatabase {
  id: string;
  name: string;
  logo: string;
  description: string;
  website: string;
  deployment_models: DeploymentType[];
  data_residency: DataResidency;
  governance_features: GovernanceFeatures;
  compliance_alignment: ComplianceAlignment;
  advantages: string[];
  disadvantages: string[];
  risk_notes: string[];
  best_use_cases: string[];
  last_updated: string;
}

// Filter State interface
export interface FilterState {
  regions: Region[];
  deploymentTypes: DeploymentType[];
  complianceMaturity: ComplianceLevel[];
  searchQuery: string;
}

// Filter Options interface for available filter choices
export interface FilterOptions {
  regions: Region[];
  deploymentTypes: DeploymentType[];
  complianceMaturity: ComplianceLevel[];
}

// App State interface
export interface AppState {
  databases: VectorDatabase[];
  filters: FilterState;
  selectedDatabase: VectorDatabase | null;
  comparisonList: VectorDatabase[];
  loading: boolean;
  error: string | null;
}

// Component prop interfaces

// DatabaseCard component props
export interface DatabaseCardProps {
  database: VectorDatabase;
  onSelect: (database: VectorDatabase) => void;
  isSelected?: boolean;
}

// FilterPanel component props
export interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  availableOptions: FilterOptions;
}

// DetailModal component props
export interface DetailModalProps {
  database: VectorDatabase;
  isOpen: boolean;
  onClose: () => void;
}

// ComparisonView component props
export interface ComparisonViewProps {
  databases: VectorDatabase[];
  onRemoveDatabase: (id: string) => void;
  onClose: () => void;
}