/* global fetchAPI */
/* global submitAPI */
import { useReducer } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'; // useNavigate lets us redirect after submit
import './App.css';
import Nav from './Nav';
import Header from './Header';
import Main from './Main';
import Footer from './Footer';
import BookingPage from './BookingPage';
import ConfirmedBooking from './ConfirmedBooking'; // the new confirmation page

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

// separate inner component so useNavigate() can be called -
// it only works inside components rendered UNDER BrowserRouter,
// and App itself renders the BrowserRouter, so it can't call
// useNavigate directly at its own top level
function AppRoutes() {
  const navigate = useNavigate(); // gives a function to redirect programmatically
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);

  // called by BookingForm on submit - lives here so it can navigate on success
  const submitForm = (formData) => {
  const success = submitAPI(formData);
  if (success) {
    navigate('/booking-confirmed');
  }
  return success; // now BookingForm can react to failure too, not just success
};

  return (
    <>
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
              submitForm={submitForm} // passed down so BookingForm can call it on submit
            />
          }
        />
        <Route path="/booking-confirmed" element={<ConfirmedBooking />} /> {/* new route */}
      </Routes>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter> {/* AppRoutes must be INSIDE here for useNavigate to work */}
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;