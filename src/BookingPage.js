import BookingForm from './BookingForm';

// receives availableTimes/dispatch from App, just passes them further down
function BookingPage({ availableTimes, dispatch }) {
  return (
    <main className="booking-page">
      <h1>Reserve a Table</h1>
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} />
    </main>
  );
}

export default BookingPage;