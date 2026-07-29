import BookingForm from './BookingForm'; // the actual form fields

function BookingPage() {
  return (
    <main className="booking-page">
      <h1>Reserve a Table</h1>
      <BookingForm />
    </main>
  );
}

export default BookingPage;