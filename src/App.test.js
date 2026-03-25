import { render, screen } from '@testing-library/react';
import App from './App';

test('renders fox gallery header', () => {
  render(<App />);
  const headerElement = screen.getByText(/fox gallery/i);
  expect(headerElement).toBeInTheDocument();
});
