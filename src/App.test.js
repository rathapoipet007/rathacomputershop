import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the Khmer computer shop storefront', () => {
  render(<App />);
  const brandElements = screen.getAllByText('រដ្ឋា កុំព្យូទ័រ');
  expect(brandElements.length).toBeGreaterThan(0);
  expect(screen.getByText('ផលិតផលពេញនិយម')).toBeInTheDocument();
  expect(screen.getByText('MacBook Air M3 (13 អ៊ីញ)')).toBeInTheDocument();
});

test('adds a product to the cart and updates the cart badge', () => {
  render(<App />);
  const addButtons = screen.getAllByRole('button', { name: /ទៅកន្ត្រក/ });
  fireEvent.click(addButtons[0]);
  expect(screen.getByRole('status')).toHaveTextContent('បានបន្ថែម');
  expect(
    screen.getByText('1', { selector: '.cart-btn__count' })
  ).toBeInTheDocument();
});

test('opens the product detail page when a product is clicked', () => {
  render(<App />);
  fireEvent.click(
    screen.getByRole('button', { name: 'MacBook Air M3 (13 អ៊ីញ)' })
  );
  expect(screen.getByText('លក្ខណៈបច្ចេកទេស')).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: /បន្ថែមទៅកន្ត្រក/ })
  ).toBeInTheDocument();
});

test('updates quantity in the cart and completes checkout', () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole('button', { name: /ទៅកន្ត្រក/ })[0]);
  fireEvent.click(screen.getByRole('button', { name: 'បើកកន្ត្រកទំនិញ' }));
  fireEvent.click(screen.getByRole('button', { name: 'បង្កើនចំនួន' }));
  expect(screen.getAllByText('$2,398').length).toBeGreaterThan(0);
  fireEvent.click(screen.getByRole('button', { name: 'បង់ប្រាក់' }));
  expect(
    screen.getByText('ការបញ្ជាទិញបានជោគជ័យ!')
  ).toBeInTheDocument();
});

