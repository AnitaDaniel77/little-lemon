import { Link } from 'react-router-dom'; // navigates without a full page reload
import logo from './assets/Logo.svg'; // Little Lemon logo

function Nav() {
  return (
    <nav className="navbar">
      <img src={logo} alt="Little Lemon logo" className="nav-logo" />
      <ul className="navbar__links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/reservations">Reservations</Link></li>
        <li><Link to="/order-online">Order online</Link></li>
        <li><Link to="/login">Login</Link></li>
      </ul>
    </nav>
  );
}

export default Nav;