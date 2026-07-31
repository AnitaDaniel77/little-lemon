import heroImage from './assets/restauranfood.jpg';

function Header() {
  return (
    <header className="hero">
      <div className="hero__content">
        <h1>Little Lemon <span className="hero__location">Chicago</span></h1>
        <p className="hero__subtitle">
          We are a family owned Mediterranean restaurant, focused on
          traditional recipes served with a modern twist.
        </p>
        <button className="btn-primary" aria-label="Reserve a table">Reserve a Table</button>
      </div>
      <img src={heroImage} alt="Little Lemon signature dish" className="hero__image" />
    </header>
  );
}

export default Header;