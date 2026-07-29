import { useState } from 'react'; // tracks submitted bookings locally on this page
import BookingForm from './BookingForm';

function BookingPage({ availableTimes, dispatch }) {
  // holds every booking submitted so far - starts empty
  const [bookingData, setBookingData] = useState([]);

  // called by BookingForm after a successful submission
  const addBooking = (newBooking) => {
    setBookingData([...bookingData, newBooking]); // adds the new booking without mutating the old array
  };

  return (
    <main className="booking-page">
      <h1>Reserve a Table</h1>
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        addBooking={addBooking} // passed down so the form can report back on submit
      />

      {bookingData.length > 0 && ( // only show the table once there's at least 1 booking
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
              <tr key={index}> {/* index is fine here since bookings aren't reordered/removed */}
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