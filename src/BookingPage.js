import { useState } from 'react';
import BookingForm from './BookingForm';

function BookingPage({ availableTimes, dispatch, submitForm }) {
  const [bookingData, setBookingData] = useState([]);

  const addBooking = (newBooking) => {
    setBookingData([...bookingData, newBooking]);
  };

  return (
    <main className="booking-page">
      <h1>Reserve a Table</h1>
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        addBooking={addBooking}
        submitForm={submitForm} // passed straight through to the form
      />

      {bookingData.length > 0 && (
        <table className="booking-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Guests</th>
              <th>Occasion</th>
            </tr>
          </thead>
          <tbody>
            {bookingData.map((booking, index) => (
              <tr key={index}>
                <td>{booking.date}</td>
                <td>{booking.time}</td>
                <td>{booking.guests}</td>
                <td>{booking.occasion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}

export default BookingPage;