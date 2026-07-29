function Footer() {
  return (
    <footer className="footer">
      <div>
        {/* Logo placeholder for footer branding */}
        <p>Little Lemon</p>
      </div>

      <div>
        <h4>Doormat Navigation</h4>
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
      </div>

      <div>
        <h4>Contact</h4>
        {/* Contact details */}
        <address>
          123 Main St, Chicago<br />
          (000) 000-0000
        </address>
      </div>

      <div>
        <h4>Social Media Links</h4>
        {/* Social media links */}
        <ul>
          <li><a href="https://facebook.com">Facebook</a></li>
          <li><a href="https://instagram.com">Instagram</a></li>
          <li><a href="https://twitter.com">Twitter</a></li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;