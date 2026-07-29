/* global fetchAPI */
import { useReducer } from 'react'; // lets availableTimes live above both routes
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Nav from './Nav';
import Header from './Header';
import Main from './Main';
import Footer from './Footer';
import BookingPage from './BookingPage';

// handles state changes for availableTimes - called whenever dispatch() runs
export function updateTimes(state, action) {
  switch (action.type) {
    case 'date_change':
      return fetchAPI(new Date(action.date)); // fetchAPI is global, loaded via index.html
    default:
      return state;
  }
}

// builds the starting list of times, runs once on first render
export function initializeTimes() {
  const today = new Date();
  return fetchAPI(today);
}

function App() {
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);

  return (
    <BrowserRouter>
      <Nav />
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route
          path="/reservations"
          element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} />}
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;