function Footer() {
  return (
    <footer>
      {/* Logo placeholder for footer branding */}
      <p>Little Lemon</p>

      {/* Doormat navigation — repeated site links */}
      <nav>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/menu">Menu</a></li>
          <li><a href="/reservations">Reservations</a></li>
          <li><a href="/order-online">Order online</a></li>
          <li><a href="/login">Login</a></li>
        </ul>
      </nav>

      {/* Contact details */}
      <address>
        123 Main St, Chicago<br />
        (000) 000-0000
      </address>

      {/* Social media links */}
      <ul>
        <li><a href="https://facebook.com">Facebook</a></li>
        <li><a href="https://instagram.com">Instagram</a></li>
        <li><a href="https://twitter.com">Twitter</a></li>
      </ul>
    </footer>
  );
}

export default Footer;