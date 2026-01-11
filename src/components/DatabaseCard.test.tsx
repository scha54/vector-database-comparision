import { render, screen, fireEvent } from '@testing-library/react';
import DatabaseCard from './DatabaseCard';
import { VectorDatabase } from '../types';

// Mock database data for testing
const mockDatabase: VectorDatabase = {
  id: 'test-db',
  name: 'Test Database',
  logo: '/test-logo.svg',
  description: 'A test database for unit testing',
  website: 'https://test.com',
  deployment_models: ['Managed', 'Self-hosted'],
  data_residency: {
    supported: true,
    regions: ['US', 'EU'],
    limitations: 'Test limitations',
    data_centers: [
      {
        region: 'US',
        location: 'Test US Location',
        certifications: ['SOC 2']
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
    backup_retention: '30 days',
    incident_response: true
  },
  compliance_alignment: {
    GDPR: 'Strong',
    CCPA: 'Partial',
    DPDP_India: 'Weak',
    SOC2_ISO: true,
    HIPAA: 'Partial',
    certifications: ['SOC 2', 'ISO 27001']
  },
  advantages: ['Test advantage 1', 'Test advantage 2'],
  disadvantages: ['Test disadvantage 1'],
  risk_notes: ['Test risk note'],
  best_use_cases: ['Test use case'],
  last_updated: '2024-01-15'
};

describe('DatabaseCard', () => {
  const mockOnSelect = jest.fn();

  beforeEach(() => {
    mockOnSelect.mockClear();
  });

  test('renders database name and description', () => {
    render(<DatabaseCard database={mockDatabase} onSelect={mockOnSelect} />);
    
    expect(screen.getByText('Test Database')).toBeInTheDocument();
    expect(screen.getByText('A test database for unit testing')).toBeInTheDocument();
  });

  test('displays compliance indicator with correct color', () => {
    render(<DatabaseCard database={mockDatabase} onSelect={mockOnSelect} />);
    
    const complianceIndicator = screen.getByText('Strong');
    expect(complianceIndicator).toBeInTheDocument();
    expect(complianceIndicator).toHaveClass('bg-green-100', 'text-green-800');
  });

  test('shows deployment type badges', () => {
    render(<DatabaseCard database={mockDatabase} onSelect={mockOnSelect} />);
    
    expect(screen.getByText('Managed')).toBeInTheDocument();
    expect(screen.getByText('Self-hosted')).toBeInTheDocument();
  });

  test('displays governance score', () => {
    render(<DatabaseCard database={mockDatabase} onSelect={mockOnSelect} />);
    
    // Should show a percentage score
    expect(screen.getByText(/\d+%/)).toBeInTheDocument();
  });

  test('calls onSelect when clicked', () => {
    render(<DatabaseCard database={mockDatabase} onSelect={mockOnSelect} />);
    
    const card = screen.getByRole('button');
    fireEvent.click(card);
    
    expect(mockOnSelect).toHaveBeenCalledWith(mockDatabase);
  });

  test('calls onSelect when Enter key is pressed', () => {
    render(<DatabaseCard database={mockDatabase} onSelect={mockOnSelect} />);
    
    const card = screen.getByRole('button');
    fireEvent.keyDown(card, { key: 'Enter' });
    
    expect(mockOnSelect).toHaveBeenCalledWith(mockDatabase);
  });

  test('calls onSelect when Space key is pressed', () => {
    render(<DatabaseCard database={mockDatabase} onSelect={mockOnSelect} />);
    
    const card = screen.getByRole('button');
    fireEvent.keyDown(card, { key: ' ' });
    
    expect(mockOnSelect).toHaveBeenCalledWith(mockDatabase);
  });

  test('shows region count', () => {
    render(<DatabaseCard database={mockDatabase} onSelect={mockOnSelect} />);
    
    expect(screen.getByText('2 regions')).toBeInTheDocument();
  });

  test('shows last updated date', () => {
    render(<DatabaseCard database={mockDatabase} onSelect={mockOnSelect} />);
    
    expect(screen.getByText(/Updated/)).toBeInTheDocument();
  });

  test('applies selected styling when isSelected is true', () => {
    render(<DatabaseCard database={mockDatabase} onSelect={mockOnSelect} isSelected={true} />);
    
    const card = screen.getByRole('button');
    expect(card).toHaveClass('border-blue-500', 'ring-2', 'ring-blue-200');
  });
});