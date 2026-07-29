/* global fetchAPI, submitAPI */
import { useReducer, useState } from 'react'; // useState for bookingData
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Nav from './Nav';
import Header from './Header';
import Main from './Main';
import Footer from './Footer';
import BookingPage from './BookingPage';

export function updateTimes(state, action) {
  switch (action.type) {
    case 'date_change':
      return fetchAPI(new Date(action.date));
    default:
      return state;
  }
}

export function initializeTimes() {
  const today = new Date();
  return fetchAPI(today);
}

function App() {
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);
  const [bookingData, setBookingData] = useState([]); // holds every submitted reservation so far

  // called from BookingForm on submit - adds the new booking to the list
  const submitBooking = (formData) => {
    const success = submitAPI(formData); // real API call, returns true/false
    if (success) {
      setBookingData((prev) => [...prev, formData]); // append without mutating the old array
    }
    return success;
  };

  return (
    <BrowserRouter>
      <Nav />
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route
          path="/reservations"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              bookingData={bookingData}
              submitBooking={submitBooking}
            />
          }
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;