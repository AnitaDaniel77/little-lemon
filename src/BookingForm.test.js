import { render, screen } from '@testing-library/react'; // test rendering + querying tools
import BookingForm from './BookingForm';

test('renders the Choose date label', () => {
  // dummy props since BookingForm now expects them from App
  render(<BookingForm availableTimes={['17:00', '18:00']} dispatch={() => {}} />);

  const labelElement = screen.getByText('Choose date');
  expect(labelElement).toBeInTheDocument(); // confirms it's actually rendered
});