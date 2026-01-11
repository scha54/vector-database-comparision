import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { DetailModalProps, VectorDatabase, Region, ComplianceLevel } from '../types';

// Tab types for the modal interface
type TabType = 'overview' | 'governance' | 'compliance' | 'risks';

interface Tab {
  id: TabType;
  label: string;
  ariaLabel: string;
}

const tabs: Tab[] = [
  { id: 'overview', label: 'Overview', ariaLabel: 'Database overview information' },
  { id: 'governance', label: 'Governance', ariaLabel: 'Data governance features and capabilities' },
  { id: 'compliance', label: 'Compliance', ariaLabel: 'Regional compliance and regulatory alignment' },
  { id: 'risks', label: 'Risk Assessment', ariaLabel: 'Risk analysis and deployment considerations' }
];

const DetailModal: React.FC<DetailModalProps> = ({ database, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Focus management - store previous focus and set initial focus
  useEffect(() => {
    if (isOpen) {
      // Store the currently focused element
      previousFocusRef.current = document.activeElement as HTMLElement;
      
      // Set focus to close button when modal opens
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 100);
    } else {
      // Restore focus to previous element when modal closes
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    }
  }, [isOpen]);

  // Handle escape key press
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscapeKey);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Handle focus trap within modal
  useEffect(() => {
    if (!isOpen || !modalRef.current) return;

    const modal = modalRef.current;
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0] as HTMLElement;
    const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTabKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;

      if (event.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstFocusable) {
          event.preventDefault();
          lastFocusable.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastFocusable) {
          event.preventDefault();
          firstFocusable.focus();
        }
      }
    };

    modal.addEventListener('keydown', handleTabKey);
    return () => modal.removeEventListener('keydown', handleTabKey);
  }, [isOpen, activeTab]);

  // Handle backdrop click
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  // Reset active tab when modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveTab('overview');
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={handleBackdropClick}
        aria-hidden="true"
      />

      {/* Modal container */}
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 lg:p-8">
        <div
          ref={modalRef}
          className="relative w-full max-w-4xl bg-white rounded-lg shadow-xl transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-lg font-semibold text-gray-600">
                    {database.name.charAt(0)}
                  </span>
                </div>
              </div>
              <div>
                <h2 id="modal-title" className="text-xl font-semibold text-gray-900">
                  {database.name}
                </h2>
                <p id="modal-description" className="text-sm text-gray-500 mt-1">
                  Vector Database Governance Details
                </p>
              </div>
            </div>
            
            <button
              ref={closeButtonRef}
              type="button"
              className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 p-2"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Tab navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Modal tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                  aria-selected={activeTab === tab.id}
                  aria-label={tab.ariaLabel}
                  role="tab"
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab content */}
          <div className="p-6 max-h-96 overflow-y-auto" role="tabpanel">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Description</h3>
                  <p className="text-gray-600">{database.description}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Deployment Models</h3>
                  <div className="flex flex-wrap gap-2">
                    {database.deployment_models.map((model) => (
                      <span
                        key={model}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Best Use Cases</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {database.best_use_cases.map((useCase, index) => (
                      <li key={index}>{useCase}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Website</h3>
                  <a
                    href={database.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    {database.website}
                  </a>
                </div>
              </div>
            )}

            {activeTab === 'governance' && (
              <div className="space-y-6">
                {/* Governance Strengths Section - Requirements 7.1 */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Governance Strengths</h3>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-green-800 mb-2">Data Ownership Clarity</h4>
                        <p className="text-sm text-green-700">
                          {database.deployment_models.includes('Self-hosted') 
                            ? 'Full data ownership and control available through self-hosted deployment options.'
                            : 'Data ownership governed by service provider terms and data processing agreements.'}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium text-green-800 mb-2">Encryption & Access Control</h4>
                        <div className="text-sm text-green-700 space-y-1">
                          <div>• Encryption at rest: {database.governance_features.encryption_at_rest ? 'Enabled' : 'Not available'}</div>
                          <div>• Encryption in transit: {database.governance_features.encryption_in_transit ? 'Enabled' : 'Not available'}</div>
                          <div>• Access controls: {database.governance_features.access_controls} level</div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-green-800 mb-2">Auditability</h4>
                        <div className="text-sm text-green-700 space-y-1">
                          <div>• Audit logging: {database.governance_features.audit_logs}</div>
                          <div>• Data lineage: {database.governance_features.data_lineage ? 'Available' : 'Not available'}</div>
                          <div>• Incident response: {database.governance_features.incident_response ? 'Supported' : 'Limited'}</div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-green-800 mb-2">Deletion Support</h4>
                        <div className="text-sm text-green-700 space-y-1">
                          <div>• Data deletion: {database.governance_features.data_deletion_support} support</div>
                          <div>• Backup retention: {database.governance_features.backup_retention}</div>
                          <div>• Right to be forgotten: {database.governance_features.data_deletion_support === 'Strong' ? 'Compliant' : 'Limited compliance'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Governance Limitations Section - Requirements 7.2 */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Governance Limitations</h3>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-amber-800 mb-2">Vendor Lock-in Risks</h4>
                        <div className="text-sm text-amber-700 space-y-1">
                          {database.deployment_models.includes('Self-hosted') ? (
                            <div>• Reduced risk: Self-hosted options available</div>
                          ) : (
                            <div>• High risk: Managed service only</div>
                          )}
                          <div>• API portability: {database.name.toLowerCase().includes('postgresql') || database.name.toLowerCase().includes('mongodb') || database.name.toLowerCase().includes('elasticsearch') || database.name.toLowerCase().includes('redis') ? 'Standard APIs available' : 'Proprietary APIs may limit portability'}</div>
                          <div>• Data export: {database.governance_features.data_deletion_support === 'Strong' ? 'Full export capabilities' : 'Limited export options'}</div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-amber-800 mb-2">Metadata Leakage Risks</h4>
                        <div className="text-sm text-amber-700 space-y-1">
                          <div>• Query patterns: {database.governance_features.audit_logs === 'Full' ? 'Logged and potentially exposed' : 'Limited logging reduces risk'}</div>
                          <div>• Usage analytics: {database.deployment_models.includes('Managed') ? 'Service provider may collect usage data' : 'Self-hosted eliminates provider analytics'}</div>
                          <div>• Index structure: Vector embeddings may reveal data characteristics</div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-amber-800 mb-2">Limited Deletion Guarantees</h4>
                        <div className="text-sm text-amber-700 space-y-1">
                          <div>• Backup retention: {database.governance_features.backup_retention !== 'Manual' ? 'Automated backups may retain deleted data' : 'Manual backup management required'}</div>
                          <div>• Replication lag: Distributed systems may have temporary inconsistencies</div>
                          <div>• Cache persistence: {database.name.toLowerCase().includes('redis') ? 'In-memory data may persist in memory dumps' : 'Standard cache invalidation applies'}</div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-amber-800 mb-2">Lack of Explainability</h4>
                        <div className="text-sm text-amber-700 space-y-1">
                          <div>• Vector similarity: Mathematical operations not easily interpretable</div>
                          <div>• Algorithm transparency: {database.name.toLowerCase().includes('open') || database.name.toLowerCase().includes('chroma') || database.name.toLowerCase().includes('weaviate') || database.name.toLowerCase().includes('milvus') || database.name.toLowerCase().includes('qdrant') ? 'Open-source algorithms available for review' : 'Proprietary algorithms limit transparency'}</div>
                          <div>• Decision traceability: Limited ability to explain why specific results were returned</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Technical Governance Features */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Technical Governance Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Access Controls</span>
                        <span className="text-sm text-gray-600">{database.governance_features.access_controls}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Encryption at Rest</span>
                        <span className={`text-sm ${database.governance_features.encryption_at_rest ? 'text-green-600' : 'text-red-600'}`}>
                          {database.governance_features.encryption_at_rest ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Encryption in Transit</span>
                        <span className={`text-sm ${database.governance_features.encryption_in_transit ? 'text-green-600' : 'text-red-600'}`}>
                          {database.governance_features.encryption_in_transit ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Audit Logs</span>
                        <span className="text-sm text-gray-600">{database.governance_features.audit_logs}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Data Deletion Support</span>
                        <span className="text-sm text-gray-600">{database.governance_features.data_deletion_support}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Data Lineage</span>
                        <span className={`text-sm ${database.governance_features.data_lineage ? 'text-green-600' : 'text-red-600'}`}>
                          {database.governance_features.data_lineage ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Backup Retention</span>
                        <span className="text-sm text-gray-600">{database.governance_features.backup_retention}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Incident Response</span>
                        <span className={`text-sm ${database.governance_features.incident_response ? 'text-green-600' : 'text-red-600'}`}>
                          {database.governance_features.incident_response ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Advantages and Disadvantages */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3">Advantages</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {database.advantages.map((advantage, index) => (
                        <li key={index}>{advantage}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3">Disadvantages</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {database.disadvantages.map((disadvantage, index) => (
                        <li key={index}>{disadvantage}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'compliance' && (
              <RegionalComplianceView database={database} />
            )}

            {activeTab === 'risks' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Risk Notes</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {database.risk_notes.map((note, index) => (
                      <li key={index}>{note}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Data Centers</h3>
                  {database.data_residency.data_centers.length > 0 ? (
                    <div className="space-y-3">
                      {database.data_residency.data_centers.map((center, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-medium text-gray-900">{center.location}</span>
                            <span className="text-sm text-gray-500">{center.region}</span>
                          </div>
                          {center.certifications.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {center.certifications.map((cert, certIndex) => (
                                <span
                                  key={certIndex}
                                  className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800"
                                >
                                  {cert}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">No specific data center information available.</p>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Last Updated</h3>
                  <p className="text-sm text-gray-600">
                    {new Date(database.last_updated).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Modal footer */}
          <div className="flex justify-end px-6 py-4 border-t border-gray-200 bg-gray-50">
            <button
              type="button"
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Regional Compliance View Component
interface RegionalComplianceViewProps {
  database: VectorDatabase;
}

const RegionalComplianceView: React.FC<RegionalComplianceViewProps> = ({ database }) => {
  const [activeRegion, setActiveRegion] = useState<Region>('EU');

  // Regional compliance data derived from database information
  const getRegionalCompliance = (region: Region) => {
    const baseCompliance = {
      EU: {
        regulation: 'GDPR (General Data Protection Regulation)',
        compliance_level: database.compliance_alignment.GDPR,
        key_requirements: [
          'Data subject consent and rights',
          'Data minimization and purpose limitation',
          'Right to be forgotten (erasure)',
          'Data protection by design and default',
          'Cross-border data transfer restrictions'
        ],
        gaps: getComplianceGaps(database.compliance_alignment.GDPR, 'EU'),
        deployment_recommendations: getDeploymentRecommendations(database, 'EU'),
        data_residency_notes: getDataResidencyNotes(database, 'EU')
      },
      US: {
        regulation: 'CCPA/CPRA (California Consumer Privacy Act)',
        compliance_level: database.compliance_alignment.CCPA,
        key_requirements: [
          'Consumer right to know about data collection',
          'Right to delete personal information',
          'Right to opt-out of sale of personal information',
          'Non-discrimination for exercising privacy rights',
          'Reasonable security procedures'
        ],
        gaps: getComplianceGaps(database.compliance_alignment.CCPA, 'US'),
        deployment_recommendations: getDeploymentRecommendations(database, 'US'),
        data_residency_notes: getDataResidencyNotes(database, 'US')
      },
      India: {
        regulation: 'DPDP Act (Digital Personal Data Protection Act)',
        compliance_level: database.compliance_alignment.DPDP_India,
        key_requirements: [
          'Lawful basis for data processing',
          'Data localization requirements',
          'Consent management and withdrawal',
          'Data breach notification',
          'Cross-border data transfer restrictions'
        ],
        gaps: getComplianceGaps(database.compliance_alignment.DPDP_India, 'India'),
        deployment_recommendations: getDeploymentRecommendations(database, 'India'),
        data_residency_notes: getDataResidencyNotes(database, 'India')
      },
      Global: {
        regulation: 'Global Standards (SOC2, ISO 27001)',
        compliance_level: database.compliance_alignment.SOC2_ISO ? 'Strong' : 'Partial' as ComplianceLevel,
        key_requirements: [
          'Information security management',
          'Access control and authentication',
          'Data encryption and protection',
          'Incident response procedures',
          'Regular security assessments'
        ],
        gaps: getComplianceGaps(database.compliance_alignment.SOC2_ISO ? 'Strong' : 'Partial' as ComplianceLevel, 'Global'),
        deployment_recommendations: getDeploymentRecommendations(database, 'Global'),
        data_residency_notes: getDataResidencyNotes(database, 'Global')
      }
    };

    return baseCompliance[region];
  };

  const regions: { id: Region; label: string; description: string }[] = [
    { id: 'EU', label: 'EU (GDPR)', description: 'European Union data protection regulation' },
    { id: 'US', label: 'US (CCPA/CPRA)', description: 'California and federal privacy laws' },
    { id: 'India', label: 'India (DPDP)', description: 'Digital Personal Data Protection Act' },
    { id: 'Global', label: 'Global Standards', description: 'International security standards' }
  ];

  const currentCompliance = getRegionalCompliance(activeRegion);

  return (
    <div className="space-y-6">
      {/* Regional Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8" aria-label="Regional compliance tabs">
          {regions.map((region) => (
            <button
              key={region.id}
              type="button"
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeRegion === region.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveRegion(region.id)}
              aria-selected={activeRegion === region.id}
              role="tab"
            >
              {region.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Regional Compliance Content */}
      <div className="space-y-6" role="tabpanel">
        {/* Compliance Overview */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-medium text-gray-900">{currentCompliance.regulation}</h3>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              currentCompliance.compliance_level === 'Strong' ? 'bg-green-100 text-green-800' :
              currentCompliance.compliance_level === 'Partial' ? 'bg-yellow-100 text-yellow-800' :
              currentCompliance.compliance_level === 'Weak' ? 'bg-red-100 text-red-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {currentCompliance.compliance_level} Compliance
            </span>
          </div>
          <p className="text-sm text-gray-600">
            {regions.find(r => r.id === activeRegion)?.description}
          </p>
        </div>

        {/* Key Requirements */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-3">Key Requirements</h4>
          <ul className="space-y-2">
            {currentCompliance.key_requirements.map((requirement, index) => (
              <li key={index} className="flex items-start">
                <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span className="text-sm text-gray-700">{requirement}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Compliance Gaps */}
        {currentCompliance.gaps.length > 0 && (
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-3">Known Gaps</h4>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <ul className="space-y-2">
                {currentCompliance.gaps.map((gap, index) => (
                  <li key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3"></div>
                    <span className="text-sm text-amber-800">{gap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Data Residency */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-3">Data Residency</h4>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800 mb-3">{currentCompliance.data_residency_notes}</p>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-blue-900">Regional Support</span>
                <span className={`text-sm ${
                  database.data_residency.regions.includes(activeRegion) || activeRegion === 'Global' 
                    ? 'text-green-600' : 'text-red-600'
                }`}>
                  {database.data_residency.regions.includes(activeRegion) || activeRegion === 'Global' 
                    ? 'Available' : 'Not Available'}
                </span>
              </div>
              {database.data_residency.limitations && (
                <div>
                  <span className="text-sm font-medium text-blue-900 block mb-1">Limitations</span>
                  <p className="text-sm text-blue-800">{database.data_residency.limitations}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Deployment Recommendations */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-3">Deployment Recommendations</h4>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <ul className="space-y-2">
              {currentCompliance.deployment_recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                  <span className="text-sm text-green-800">{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications for this region */}
        {database.compliance_alignment.certifications.length > 0 && (
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-3">Relevant Certifications</h4>
            <div className="flex flex-wrap gap-2">
              {database.compliance_alignment.certifications
                .filter(cert => isRelevantCertification(cert, activeRegion))
                .map((cert, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper functions for generating regional compliance information
function getComplianceGaps(complianceLevel: ComplianceLevel, region: Region): string[] {
  if (complianceLevel === 'Strong') return [];
  
  const commonGaps = {
    EU: [
      'Limited data subject rights automation',
      'Cross-border transfer documentation gaps',
      'Incomplete data processing records'
    ],
    US: [
      'Consumer request handling automation',
      'Third-party data sharing transparency',
      'Opt-out mechanism limitations'
    ],
    India: [
      'Data localization compliance gaps',
      'Consent management system limitations',
      'Cross-border transfer restrictions'
    ],
    Global: [
      'Security control documentation',
      'Incident response procedures',
      'Regular compliance assessments'
    ]
  };

  if (complianceLevel === 'Weak') {
    return commonGaps[region] || [];
  }
  
  // Partial compliance - return subset of gaps
  return (commonGaps[region] || []).slice(0, 2);
}

function getDeploymentRecommendations(database: VectorDatabase, region: Region): string[] {
  const hasRegionalSupport = database.data_residency.regions.includes(region) || region === 'Global';
  const hasSelfHosted = database.deployment_models.includes('Self-hosted');
  const hasManaged = database.deployment_models.includes('Managed');

  const recommendations = [];

  if (region === 'EU') {
    if (hasRegionalSupport && hasManaged) {
      recommendations.push('Use managed service with EU data centers for GDPR compliance');
    }
    if (hasSelfHosted) {
      recommendations.push('Consider self-hosted deployment for maximum data control');
    }
    recommendations.push('Implement data processing agreements with all vendors');
    recommendations.push('Enable audit logging for data subject request tracking');
  } else if (region === 'US') {
    if (hasRegionalSupport && hasManaged) {
      recommendations.push('Deploy in US regions for CCPA compliance');
    }
    recommendations.push('Implement consumer request handling procedures');
    recommendations.push('Configure data retention policies according to state laws');
  } else if (region === 'India') {
    if (hasRegionalSupport) {
      recommendations.push('Use India-based data centers for DPDP compliance');
    } else {
      recommendations.push('Consider self-hosted deployment for data localization');
    }
    recommendations.push('Implement consent management systems');
    recommendations.push('Establish data breach notification procedures');
  } else { // Global
    recommendations.push('Choose deployment model based on specific regional requirements');
    recommendations.push('Implement comprehensive security controls');
    recommendations.push('Maintain regular compliance assessments');
  }

  return recommendations;
}

function getDataResidencyNotes(database: VectorDatabase, region: Region): string {
  const hasRegionalSupport = database.data_residency.regions.includes(region);
  
  if (region === 'EU') {
    return hasRegionalSupport 
      ? 'Data can be stored within EU boundaries to meet GDPR requirements.'
      : 'No dedicated EU data centers. Consider data transfer impact assessments.';
  } else if (region === 'US') {
    return hasRegionalSupport 
      ? 'US data centers available for domestic data storage requirements.'
      : 'Limited US-specific data residency options available.';
  } else if (region === 'India') {
    return hasRegionalSupport 
      ? 'India data centers support local data residency requirements.'
      : 'No India-specific data centers. May require self-hosted deployment.';
  } else { // Global
    return 'Global deployment options available based on specific regional requirements.';
  }
}

function isRelevantCertification(certification: string, region: Region): boolean {
  const regionKeywords = {
    EU: ['GDPR', 'EU', 'European'],
    US: ['SOC', 'FedRAMP', 'CCPA', 'US'],
    India: ['India', 'DPDP'],
    Global: ['SOC', 'ISO', 'Global']
  };

  const keywords = regionKeywords[region] || [];
  return keywords.some(keyword => 
    certification.toLowerCase().includes(keyword.toLowerCase())
  );
}

export default DetailModal;