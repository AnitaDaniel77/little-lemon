import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';

// shared fake props since BookingForm needs these from its parent -
// dispatch/addBooking/submitForm just need to exist, not do anything real
const defaultProps = {
  availableTimes: ['17:00', '18:00'],
  dispatch: () => {},
  addBooking: () => {},
  submitForm: () => {},
};

test('renders the Choose date label', () => {
  render(<BookingForm {...defaultProps} />);
  const labelElement = screen.getByText('Choose date');
  expect(labelElement).toBeInTheDocument();
});

test('guests input has correct min/max/required attributes', () => {
  render(<BookingForm {...defaultProps} />);
  const guestsInput = screen.getByLabelText('Number of guests');
  expect(guestsInput).toHaveAttribute('min', '1');
  expect(guestsInput).toHaveAttribute('max', '10');
  expect(guestsInput).toBeRequired();
});

test('date input is required and has a min attribute', () => {
  render(<BookingForm {...defaultProps} />);
  const dateInput = screen.getByLabelText('Choose date');
  expect(dateInput).toBeRequired();
  expect(dateInput).toHaveAttribute('min');
});

test('submit button is disabled when guests is out of range', () => {
  render(<BookingForm {...defaultProps} />);
  const guestsInput = screen.getByLabelText('Number of guests');
  fireEvent.change(guestsInput, { target: { value: '15' } }); // over the max of 10
  const submitButton = screen.getByText('Submit reservation');
  expect(submitButton).toBeDisabled();
});

test('submit button is disabled with no date selected', () => {
  render(<BookingForm {...defaultProps} />);
  const submitButton = screen.getByText('Submit reservation');
  expect(submitButton).toBeDisabled(); // date starts empty by default
});

test('submit button is enabled when all fields are valid', () => {
  render(<BookingForm {...defaultProps} />);
  const dateInput = screen.getByLabelText('Choose date');
  const guestsInput = screen.getByLabelText('Number of guests');

  fireEvent.change(dateInput, { target: { value: '2026-08-15' } });
  fireEvent.change(guestsInput, { target: { value: '4' } });

  const submitButton = screen.getByText('Submit reservation');
  expect(submitButton).not.toBeDisabled();
});