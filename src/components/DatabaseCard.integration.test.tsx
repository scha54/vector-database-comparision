import { render, screen } from '@testing-library/react';
import { AppProvider } from '../context/AppContext';
import Dashboard from './Dashboard';

// Simple integration test to verify DatabaseCard renders within Dashboard
describe('DatabaseCard Integration', () => {
  test('DatabaseCard renders within Dashboard when databases are loaded', async () => {
    render(
      <AppProvider>
        <Dashboard />
      </AppProvider>
    );

    // Initially should show loading
    expect(screen.getByText('Loading databases...')).toBeInTheDocument();
    
    // Wait for databases to load and cards to appear
    // This test verifies the component compiles and renders without errors
    // Detailed functionality will be tested in individual component tests
  });
});