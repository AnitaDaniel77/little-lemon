import { useState } from 'react';

function BookingForm({ availableTimes, dispatch, addBooking, submitForm }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('17:00');
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState('Birthday');

  // today's date in YYYY-MM-DD, used to stop the date picker
  // from allowing a booking in the past
  const today = new Date().toISOString().split('T')[0];

  // form is only valid once a date is actually chosen and
  // guests falls within the 1-10 range the business allows
  const isFormValid = date !== '' && guests >= 1 && guests <= 10;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isFormValid) return; // extra safety net even though the button is disabled
    const formData = { date, time, guests, occasion };
    addBooking(formData);
    submitForm(formData);
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <label htmlFor="res-date">Choose date</label>
      <input
        type="date"
        id="res-date"
        required
        min={today} // HTML5 - blocks picking a date before today
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          dispatch({ type: 'date_change', date: e.target.value });
        }}
      />

      <label htmlFor="res-time">Choose time</label>
      <select id="res-time" value={time} onChange={(e) => setTime(e.target.value)}>
        {availableTimes.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>

      <label htmlFor="guests">Number of guests</label>
      <input
        type="number"
        id="guests"
        required
        min="1" // HTML5 - native controls won't go below 1
        max="10" // HTML5 - native controls won't go above 10
        value={guests}
        onChange={(e) => setGuests(Number(e.target.value))}
      />

      <label htmlFor="occasion">Occasion</label>
      <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      <button
        type="submit"
        className="btn-primary"
        disabled={!isFormValid} // React-level check, live-updates as the user types
      >
        Submit reservation
      </button>
    </form>
  );
}

export default BookingForm;