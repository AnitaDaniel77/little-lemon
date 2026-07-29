import { useState } from 'react'; // lets this form track its own data

function BookingForm() {
  // one state variable per field - this is what makes the form "controlled"
  const [date, setDate] = useState('');
  const [time, setTime] = useState('17:00');
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState('Birthday');

  // hardcoded for now - will later come from an API/availability check
  const [availableTimes] = useState(['17:00', '18:00', '19:00', '20:00', '21:00']);

  const handleSubmit = (event) => {
    event.preventDefault(); // stops the page from reloading on submit
    console.log({ date, time, guests, occasion }); // stand-in until an API exists
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <label htmlFor="res-date">Choose date</label>
      <input
        type="date"
        id="res-date"
        value={date}
        onChange={(e) => setDate(e.target.value)} // keeps state in sync on every change
      />

      <label htmlFor="res-time">Choose time</label>
      <select
        id="res-time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      >
        {availableTimes.map((t) => (
          <option key={t} value={t}>{t}</option> // key helps React track each option
        ))}
      </select>

      <label htmlFor="guests">Number of guests</label>
      <input
        type="number"
        id="guests"
        min="1"
        max="10"
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
      />

      <label htmlFor="occasion">Occasion</label>
      <select
        id="occasion"
        value={occasion}
        onChange={(e) => setOccasion(e.target.value)}
      >
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      <button type="submit" className="btn-primary">Submit reservation</button>
    </form>
  );
}

export default BookingForm;