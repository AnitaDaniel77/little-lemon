import { useState } from 'react';

function BookingForm({ availableTimes, dispatch, addBooking, submitForm }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('17:00');
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState('Birthday');
  const [submitError, setSubmitError] = useState(''); // shows a message if the API submission fails

  const today = new Date().toISOString().split('T')[0];

  // separate flags per field, so the message shown always matches the actual problem
  const isDateValid = date !== '';
  const isGuestsValid = guests >= 1 && guests <= 10;
  const isFormValid = isDateValid && isGuestsValid;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isFormValid) return;

    const formData = { date, time, guests, occasion };
    const success = submitForm(formData); // now expects submitForm to report back whether it worked

    if (success) {
      addBooking(formData);
      setSubmitError('');
    } else {
      // heuristic fix: previously nothing happened here at all - now
      // the user gets told explicitly that submission failed
      setSubmitError('Something went wrong submitting your reservation. Please try again.');
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <label htmlFor="res-date">Choose date</label>
      <input
        type="date"
        id="res-date"
        required
        min={today}
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          dispatch({ type: 'date_change', date: e.target.value });
        }}
      />
      {!isDateValid && (
        <p className="field-error">Please select a date to continue.</p>
        // heuristic fix: explains exactly why the button is disabled,
        // instead of leaving the user to guess
      )}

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
        min="1"
        max="10"
        value={guests}
        onChange={(e) => setGuests(Number(e.target.value))}
      />
      {!isGuestsValid && (
        <p className="field-error">Guests must be between 1 and 10.</p>
      )}

      <label htmlFor="occasion">Occasion</label>
      <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      {submitError && <p className="field-error">{submitError}</p>}

      <button type="submit" className="btn-primary" aria-label="On Click" disabled={!isFormValid}>
        Submit reservation
      </button>
    </form>
  );
}

export default BookingForm;