import { BrowserRouter, Routes, Route } from 'react-router-dom'; // adds routing support
import './App.css';
import Nav from './Nav'; // site navigation
import Header from './Header'; // hero section
import Main from './Main'; // page content (specials, about, etc.)
import Footer from './Footer'; // footer content
import BookingPage from './BookingPage'; // reserve a table page

function App() {
  return (
    <BrowserRouter> {/* wraps the app so routing works anywhere inside */}
      <Nav />
      <Header />
      <Routes> {/* swaps content based on the current URL */}
        <Route path="/" element={<Main />} /> {/* homepage route */}
        <Route path="/reservations" element={<BookingPage />} /> {/* booking route */}
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;