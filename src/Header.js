import logo from './Logo.svg'; // Little Lemon brand logo

function Header() {
  return (
    <header>
      <img src={logo} alt="Little Lemon logo" /> {/* alt text for accessibility */}
    </header>
  );
}

export default Header;