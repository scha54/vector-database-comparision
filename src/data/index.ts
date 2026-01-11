// Data store for vector database information
import { VectorDatabase } from '../types';

export const vectorDatabases: VectorDatabase[] = [
  {
    id: 'pinecone',
    name: 'Pinecone',
    logo: '/logos/pinecone.svg',
    description: 'Fully managed vector database service optimized for machine learning applications',
    website: 'https://www.pinecone.io',
    deployment_models: ['Managed'],
    data_residency: {
      supported: true,
      regions: ['US', 'EU'],
      limitations: 'Limited regional options, primarily US-based infrastructure',
      data_centers: [
        {
          region: 'US',
          location: 'AWS US-East-1, US-West-2',
          certifications: ['SOC 2 Type II', 'ISO 27001']
        },
        {
          region: 'EU',
          location: 'AWS EU-West-1',
          certifications: ['SOC 2 Type II', 'ISO 27001']
        }
      ]
    },
    governance_features: {
      access_controls: 'Enterprise',
      encryption_at_rest: true,
      encryption_in_transit: true,
      audit_logs: 'Full',
      data_deletion_support: 'Strong',
      data_lineage: false,
      backup_retention: '30 days automatic',
      incident_response: true
    },
    compliance_alignment: {
      GDPR: 'Strong',
      CCPA: 'Strong',
      DPDP_India: 'Partial',
      SOC2_ISO: true,
      HIPAA: 'Partial',
      certifications: ['SOC 2 Type II', 'ISO 27001', 'GDPR DPA']
    },
    advantages: [
      'Fully managed service with automatic scaling',
      'Strong security and compliance features',
      'High-performance vector similarity search',
      'Enterprise-grade access controls and audit logging'
    ],
    disadvantages: [
      'Vendor lock-in with proprietary APIs',
      'Limited data residency options',
      'Higher cost for large-scale deployments',
      'No self-hosted option available'
    ],
    risk_notes: [
      'Managed service reduces operational risk but increases vendor dependency',
      'Data residency limited to AWS regions',
      'Potential metadata exposure through service APIs'
    ],
    best_use_cases: [
      'Production ML applications requiring high availability',
      'Organizations with limited vector database expertise',
      'Applications requiring enterprise security features'
    ],
    last_updated: '2024-01-15'
  },
  {
    id: 'weaviate',
    name: 'Weaviate',
    logo: '/logos/weaviate.svg',
    description: 'Open-source vector database with GraphQL API and semantic search capabilities',
    website: 'https://weaviate.io',
    deployment_models: ['Managed', 'Self-hosted', 'Hybrid'],
    data_residency: {
      supported: true,
      regions: ['US', 'EU', 'Global'],
      limitations: 'Self-hosted deployments offer full control, managed service has regional limitations',
      data_centers: [
        {
          region: 'US',
          location: 'Multiple cloud providers',
          certifications: ['SOC 2 Type II']
        },
        {
          region: 'EU',
          location: 'EU-compliant cloud regions',
          certifications: ['SOC 2 Type II', 'GDPR compliant']
        },
        {
          region: 'Global',
          location: 'Self-hosted anywhere',
          certifications: ['Depends on deployment']
        }
      ]
    },
    governance_features: {
      access_controls: 'Enterprise',
      encryption_at_rest: true,
      encryption_in_transit: true,
      audit_logs: 'Full',
      data_deletion_support: 'Strong',
      data_lineage: true,
      backup_retention: 'Configurable',
      incident_response: true
    },
    compliance_alignment: {
      GDPR: 'Strong',
      CCPA: 'Strong',
      DPDP_India: 'Strong',
      SOC2_ISO: true,
      HIPAA: 'Strong',
      certifications: ['SOC 2 Type II', 'GDPR DPA', 'ISO 27001 (managed)']
    },
    advantages: [
      'Open-source with commercial support available',
      'Flexible deployment options (managed, self-hosted, hybrid)',
      'Strong GraphQL API with semantic search',
      'Excellent data lineage and governance features'
    ],
    disadvantages: [
      'Requires more operational expertise for self-hosted deployments',
      'Performance tuning complexity',
      'Limited built-in ML model integration compared to competitors'
    ],
    risk_notes: [
      'Self-hosted deployments require security expertise',
      'Open-source dependencies may introduce supply chain risks',
      'Managed service still developing enterprise features'
    ],
    best_use_cases: [
      'Organizations requiring full data control',
      'Hybrid cloud deployments',
      'Applications needing semantic search capabilities',
      'Companies with strong DevOps capabilities'
    ],
    last_updated: '2024-01-15'
  },
  {
    id: 'qdrant',
    name: 'Qdrant',
    logo: '/logos/qdrant.svg',
    description: 'High-performance vector similarity search engine with extended filtering support',
    website: 'https://qdrant.tech',
    deployment_models: ['Managed', 'Self-hosted'],
    data_residency: {
      supported: true,
      regions: ['US', 'EU', 'Global'],
      limitations: 'Managed service limited to specific cloud regions',
      data_centers: [
        {
          region: 'US',
          location: 'AWS US regions',
          certifications: ['SOC 2 Type II']
        },
        {
          region: 'EU',
          location: 'AWS EU regions',
          certifications: ['SOC 2 Type II', 'GDPR compliant']
        },
        {
          region: 'Global',
          location: 'Self-hosted anywhere',
          certifications: ['Depends on deployment']
        }
      ]
    },
    governance_features: {
      access_controls: 'Basic',
      encryption_at_rest: true,
      encryption_in_transit: true,
      audit_logs: 'Partial',
      data_deletion_support: 'Strong',
      data_lineage: false,
      backup_retention: 'Manual configuration',
      incident_response: false
    },
    compliance_alignment: {
      GDPR: 'Partial',
      CCPA: 'Partial',
      DPDP_India: 'Weak',
      SOC2_ISO: false,
      HIPAA: 'Weak',
      certifications: ['In progress for SOC 2']
    },
    advantages: [
      'High-performance vector search with advanced filtering',
      'Rust-based implementation for memory safety',
      'Flexible deployment options',
      'Strong community and active development'
    ],
    disadvantages: [
      'Limited enterprise governance features',
      'Newer platform with evolving compliance certifications',
      'Basic access control mechanisms',
      'Limited audit logging capabilities'
    ],
    risk_notes: [
      'Emerging platform with limited compliance track record',
      'Self-hosted deployments require security hardening',
      'Limited enterprise support options'
    ],
    best_use_cases: [
      'High-performance search applications',
      'Organizations comfortable with emerging technologies',
      'Applications requiring advanced filtering capabilities'
    ],
    last_updated: '2024-01-15'
  },
  {
    id: 'milvus',
    name: 'Milvus',
    logo: '/logos/milvus.svg',
    description: 'Open-source vector database built for scalable similarity search and AI applications',
    website: 'https://milvus.io',
    deployment_models: ['Managed', 'Self-hosted'],
    data_residency: {
      supported: true,
      regions: ['US', 'EU', 'Global'],
      limitations: 'Managed service (Zilliz Cloud) has limited regional availability',
      data_centers: [
        {
          region: 'US',
          location: 'AWS, GCP, Azure US regions',
          certifications: ['SOC 2 Type II (Zilliz Cloud)']
        },
        {
          region: 'EU',
          location: 'AWS, GCP EU regions',
          certifications: ['SOC 2 Type II', 'GDPR compliant']
        },
        {
          region: 'Global',
          location: 'Self-hosted anywhere',
          certifications: ['Depends on deployment']
        }
      ]
    },
    governance_features: {
      access_controls: 'Enterprise',
      encryption_at_rest: true,
      encryption_in_transit: true,
      audit_logs: 'Full',
      data_deletion_support: 'Strong',
      data_lineage: true,
      backup_retention: 'Configurable',
      incident_response: true
    },
    compliance_alignment: {
      GDPR: 'Strong',
      CCPA: 'Strong',
      DPDP_India: 'Partial',
      SOC2_ISO: true,
      HIPAA: 'Partial',
      certifications: ['SOC 2 Type II (managed)', 'ISO 27001 (managed)', 'GDPR DPA']
    },
    advantages: [
      'Open-source with strong community support',
      'Highly scalable architecture',
      'Multiple deployment options',
      'Strong governance features in managed version'
    ],
    disadvantages: [
      'Complex setup and configuration for self-hosted',
      'Resource-intensive for large deployments',
      'Managed service (Zilliz) still expanding globally'
    ],
    risk_notes: [
      'Self-hosted deployments require significant operational expertise',
      'Open-source dependencies may introduce vulnerabilities',
      'Managed service concentration risk with single provider'
    ],
    best_use_cases: [
      'Large-scale AI applications',
      'Organizations with strong technical teams',
      'Applications requiring high scalability'
    ],
    last_updated: '2024-01-15'
  },
  {
    id: 'chroma',
    name: 'Chroma',
    logo: '/logos/chroma.svg',
    description: 'Open-source embedding database designed for AI applications',
    website: 'https://www.trychroma.com',
    deployment_models: ['Self-hosted'],
    data_residency: {
      supported: true,
      regions: ['Global'],
      limitations: 'Self-hosted only, full control over data location',
      data_centers: [
        {
          region: 'Global',
          location: 'Self-hosted anywhere',
          certifications: ['Depends on deployment infrastructure']
        }
      ]
    },
    governance_features: {
      access_controls: 'Basic',
      encryption_at_rest: false,
      encryption_in_transit: false,
      audit_logs: 'None',
      data_deletion_support: 'Limited',
      data_lineage: false,
      backup_retention: 'Manual',
      incident_response: false
    },
    compliance_alignment: {
      GDPR: 'Weak',
      CCPA: 'Weak',
      DPDP_India: 'Weak',
      SOC2_ISO: false,
      HIPAA: 'Weak',
      certifications: []
    },
    advantages: [
      'Simple, lightweight design',
      'Easy to integrate and deploy',
      'Open-source with active development',
      'Good for prototyping and development'
    ],
    disadvantages: [
      'Limited enterprise governance features',
      'No built-in security features',
      'Minimal compliance certifications',
      'Self-hosted only with manual operations'
    ],
    risk_notes: [
      'Requires manual implementation of security features',
      'No built-in compliance controls',
      'Limited production-ready features'
    ],
    best_use_cases: [
      'Development and prototyping',
      'Small-scale applications',
      'Organizations building custom governance layers'
    ],
    last_updated: '2024-01-15'
  },
  {
    id: 'postgresql-pgvector',
    name: 'PostgreSQL (pgvector)',
    logo: '/logos/postgresql.svg',
    description: 'PostgreSQL extension for vector similarity search with full SQL capabilities',
    website: 'https://github.com/pgvector/pgvector',
    deployment_models: ['Managed', 'Self-hosted', 'Hybrid'],
    data_residency: {
      supported: true,
      regions: ['US', 'EU', 'India', 'Global'],
      limitations: 'Depends on hosting provider, full control with self-hosted',
      data_centers: [
        {
          region: 'US',
          location: 'All major cloud providers',
          certifications: ['Varies by provider']
        },
        {
          region: 'EU',
          location: 'All major cloud providers',
          certifications: ['Varies by provider']
        },
        {
          region: 'India',
          location: 'Major cloud providers',
          certifications: ['Varies by provider']
        },
        {
          region: 'Global',
          location: 'Self-hosted anywhere',
          certifications: ['Depends on deployment']
        }
      ]
    },
    governance_features: {
      access_controls: 'Enterprise',
      encryption_at_rest: true,
      encryption_in_transit: true,
      audit_logs: 'Full',
      data_deletion_support: 'Strong',
      data_lineage: true,
      backup_retention: 'Configurable',
      incident_response: true
    },
    compliance_alignment: {
      GDPR: 'Strong',
      CCPA: 'Strong',
      DPDP_India: 'Strong',
      SOC2_ISO: true,
      HIPAA: 'Strong',
      certifications: ['Depends on hosting provider - most major providers certified']
    },
    advantages: [
      'Leverages mature PostgreSQL ecosystem',
      'Strong ACID compliance and data integrity',
      'Extensive governance and security features',
      'Wide availability across cloud providers'
    ],
    disadvantages: [
      'Vector search performance limitations compared to specialized databases',
      'Requires PostgreSQL expertise',
      'May not scale as well for very large vector datasets'
    ],
    risk_notes: [
      'Performance limitations for large-scale vector operations',
      'Requires proper PostgreSQL security configuration',
      'Extension dependency on pgvector maintenance'
    ],
    best_use_cases: [
      'Organizations already using PostgreSQL',
      'Applications requiring ACID compliance',
      'Hybrid relational and vector data needs'
    ],
    last_updated: '2024-01-15'
  },
  {
    id: 'mongodb-atlas',
    name: 'MongoDB Atlas Vector Search',
    logo: '/logos/mongodb.svg',
    description: 'Vector search capabilities integrated into MongoDB Atlas managed service',
    website: 'https://www.mongodb.com/products/platform/atlas-vector-search',
    deployment_models: ['Managed', 'Self-hosted'],
    data_residency: {
      supported: true,
      regions: ['US', 'EU', 'India', 'Global'],
      limitations: 'Atlas managed service available in most regions, self-hosted offers full control',
      data_centers: [
        {
          region: 'US',
          location: 'AWS, GCP, Azure US regions',
          certifications: ['SOC 2 Type II', 'ISO 27001', 'FedRAMP']
        },
        {
          region: 'EU',
          location: 'AWS, GCP, Azure EU regions',
          certifications: ['SOC 2 Type II', 'ISO 27001', 'GDPR compliant']
        },
        {
          region: 'India',
          location: 'AWS, GCP, Azure India regions',
          certifications: ['SOC 2 Type II', 'ISO 27001']
        },
        {
          region: 'Global',
          location: 'Self-hosted anywhere',
          certifications: ['Depends on deployment']
        }
      ]
    },
    governance_features: {
      access_controls: 'Enterprise',
      encryption_at_rest: true,
      encryption_in_transit: true,
      audit_logs: 'Full',
      data_deletion_support: 'Strong',
      data_lineage: true,
      backup_retention: 'Configurable up to 5 years',
      incident_response: true
    },
    compliance_alignment: {
      GDPR: 'Strong',
      CCPA: 'Strong',
      DPDP_India: 'Strong',
      SOC2_ISO: true,
      HIPAA: 'Strong',
      certifications: ['SOC 2 Type II', 'ISO 27001', 'FedRAMP', 'HIPAA BAA', 'GDPR DPA']
    },
    advantages: [
      'Integrated with existing MongoDB deployments',
      'Strong enterprise governance and compliance',
      'Global availability with extensive certifications',
      'Combines document and vector search capabilities'
    ],
    disadvantages: [
      'Vector search performance may not match specialized databases',
      'Requires MongoDB expertise and licensing',
      'Higher costs for vector-only use cases'
    ],
    risk_notes: [
      'Vendor lock-in with MongoDB ecosystem',
      'Performance considerations for pure vector workloads',
      'Complexity of managing hybrid document/vector data'
    ],
    best_use_cases: [
      'Organizations already using MongoDB',
      'Applications combining document and vector data',
      'Enterprise environments requiring extensive compliance'
    ],
    last_updated: '2024-01-15'
  },
  {
    id: 'redis-vector',
    name: 'Redis Vector Similarity',
    logo: '/logos/redis.svg',
    description: 'Vector similarity search capabilities built into Redis in-memory database',
    website: 'https://redis.io/docs/interact/search-and-query/advanced-concepts/vectors/',
    deployment_models: ['Managed', 'Self-hosted', 'Hybrid'],
    data_residency: {
      supported: true,
      regions: ['US', 'EU', 'Global'],
      limitations: 'Redis Cloud available in major regions, self-hosted offers full control',
      data_centers: [
        {
          region: 'US',
          location: 'AWS, GCP, Azure US regions',
          certifications: ['SOC 2 Type II', 'ISO 27001']
        },
        {
          region: 'EU',
          location: 'AWS, GCP, Azure EU regions',
          certifications: ['SOC 2 Type II', 'ISO 27001', 'GDPR compliant']
        },
        {
          region: 'Global',
          location: 'Self-hosted anywhere',
          certifications: ['Depends on deployment']
        }
      ]
    },
    governance_features: {
      access_controls: 'Enterprise',
      encryption_at_rest: true,
      encryption_in_transit: true,
      audit_logs: 'Partial',
      data_deletion_support: 'Strong',
      data_lineage: false,
      backup_retention: 'Configurable',
      incident_response: true
    },
    compliance_alignment: {
      GDPR: 'Strong',
      CCPA: 'Strong',
      DPDP_India: 'Partial',
      SOC2_ISO: true,
      HIPAA: 'Partial',
      certifications: ['SOC 2 Type II', 'ISO 27001', 'GDPR DPA']
    },
    advantages: [
      'Extremely fast in-memory performance',
      'Integrates with existing Redis deployments',
      'Strong enterprise features in managed version',
      'Flexible deployment options'
    ],
    disadvantages: [
      'Memory-based storage increases costs for large datasets',
      'Data persistence requires careful configuration',
      'Limited specialized vector database features'
    ],
    risk_notes: [
      'In-memory storage requires robust backup strategies',
      'Memory costs can be prohibitive for large vector datasets',
      'Data loss risk if persistence not properly configured'
    ],
    best_use_cases: [
      'High-performance, low-latency applications',
      'Organizations already using Redis',
      'Caching layer with vector search capabilities'
    ],
    last_updated: '2024-01-15'
  },
  {
    id: 'elasticsearch-vector',
    name: 'Elasticsearch Vector Search',
    logo: '/logos/elasticsearch.svg',
    description: 'Vector search capabilities integrated into Elasticsearch search engine',
    website: 'https://www.elastic.co/guide/en/elasticsearch/reference/current/dense-vector.html',
    deployment_models: ['Managed', 'Self-hosted', 'Hybrid'],
    data_residency: {
      supported: true,
      regions: ['US', 'EU', 'Global'],
      limitations: 'Elastic Cloud available in major regions, self-hosted offers full control',
      data_centers: [
        {
          region: 'US',
          location: 'AWS, GCP, Azure US regions',
          certifications: ['SOC 2 Type II', 'ISO 27001']
        },
        {
          region: 'EU',
          location: 'AWS, GCP, Azure EU regions',
          certifications: ['SOC 2 Type II', 'ISO 27001', 'GDPR compliant']
        },
        {
          region: 'Global',
          location: 'Self-hosted anywhere',
          certifications: ['Depends on deployment']
        }
      ]
    },
    governance_features: {
      access_controls: 'Enterprise',
      encryption_at_rest: true,
      encryption_in_transit: true,
      audit_logs: 'Full',
      data_deletion_support: 'Strong',
      data_lineage: true,
      backup_retention: 'Configurable',
      incident_response: true
    },
    compliance_alignment: {
      GDPR: 'Strong',
      CCPA: 'Strong',
      DPDP_India: 'Partial',
      SOC2_ISO: true,
      HIPAA: 'Strong',
      certifications: ['SOC 2 Type II', 'ISO 27001', 'FedRAMP', 'GDPR DPA']
    },
    advantages: [
      'Combines text and vector search capabilities',
      'Mature enterprise features and governance',
      'Strong ecosystem and community support',
      'Extensive compliance certifications'
    ],
    disadvantages: [
      'Complex configuration and tuning required',
      'Resource-intensive for large deployments',
      'Vector search performance may lag specialized databases'
    ],
    risk_notes: [
      'Complexity increases operational risk',
      'Resource requirements can be substantial',
      'Vendor lock-in with Elastic ecosystem'
    ],
    best_use_cases: [
      'Organizations already using Elasticsearch',
      'Applications requiring hybrid text/vector search',
      'Enterprise environments with complex search needs'
    ],
    last_updated: '2024-01-15'
  },
  {
    id: 'aws-opensearch',
    name: 'AWS OpenSearch Service',
    logo: '/logos/aws-opensearch.svg',
    description: 'Managed OpenSearch service with vector search capabilities on AWS',
    website: 'https://aws.amazon.com/opensearch-service/',
    deployment_models: ['Managed'],
    data_residency: {
      supported: true,
      regions: ['US', 'EU', 'India', 'Global'],
      limitations: 'Limited to AWS regions, strong data residency controls within AWS',
      data_centers: [
        {
          region: 'US',
          location: 'All AWS US regions',
          certifications: ['SOC 1/2/3', 'ISO 27001', 'FedRAMP', 'HIPAA']
        },
        {
          region: 'EU',
          location: 'All AWS EU regions',
          certifications: ['SOC 1/2/3', 'ISO 27001', 'GDPR compliant']
        },
        {
          region: 'India',
          location: 'AWS Asia Pacific (Mumbai)',
          certifications: ['SOC 1/2/3', 'ISO 27001']
        },
        {
          region: 'Global',
          location: 'All AWS regions worldwide',
          certifications: ['SOC 1/2/3', 'ISO 27001']
        }
      ]
    },
    governance_features: {
      access_controls: 'Enterprise',
      encryption_at_rest: true,
      encryption_in_transit: true,
      audit_logs: 'Full',
      data_deletion_support: 'Strong',
      data_lineage: true,
      backup_retention: 'Configurable up to 35 days',
      incident_response: true
    },
    compliance_alignment: {
      GDPR: 'Strong',
      CCPA: 'Strong',
      DPDP_India: 'Strong',
      SOC2_ISO: true,
      HIPAA: 'Strong',
      certifications: ['SOC 1/2/3', 'ISO 27001', 'FedRAMP', 'HIPAA BAA', 'GDPR DPA']
    },
    advantages: [
      'Fully managed AWS service with enterprise features',
      'Strong compliance and security certifications',
      'Global availability across AWS regions',
      'Integration with AWS ecosystem'
    ],
    disadvantages: [
      'AWS vendor lock-in',
      'Limited to AWS infrastructure',
      'Vector search capabilities still maturing'
    ],
    risk_notes: [
      'Single cloud provider dependency',
      'AWS service limitations and pricing changes',
      'Limited portability outside AWS ecosystem'
    ],
    best_use_cases: [
      'Organizations already using AWS',
      'Applications requiring AWS integration',
      'Enterprise environments needing strong compliance'
    ],
    last_updated: '2024-01-15'
  }
];

export default vectorDatabases;