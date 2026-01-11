import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Wrapper component for testing with router
const AppWithRouter = () => (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

describe('App', () => {
  test('renders dashboard title', () => {
    render(<AppWithRouter />);
    const titleElement = screen.getByText(/Vector Database Governance Dashboard/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders dashboard description', () => {
    render(<AppWithRouter />);
    const descriptionElement = screen.getByText(/Explore data governance and regulatory compliance/i);
    expect(descriptionElement).toBeInTheDocument();
  });
});