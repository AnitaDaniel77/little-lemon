import greekSalad from './assets/greek salad.jpg';
import bruchetta from './assets/bruchetta.svg';
import lemonDessert from './assets/lemon dessert.jpg';
import marioAdrianA from './assets/Mario and Adrian A.jpg';
import marioAdrianB from './assets/Mario and Adrian b.jpg';

function Main() {
  return (
    <main>
      <section className="specials">
        <div className="specials__header">
          <h2>Specials</h2>
          <button className="btn-primary" aria-label="View online menu">Online Menu</button>
        </div>
        <div className="specials__cards">
          <article className="card">
            <img src={greekSalad} alt="Greek salad" />
            <div className="card__body">
              <div className="card__title-row">
                <h3>Greek salad</h3>
                <span className="card__price">$12.99</span>
              </div>
              <p>The famous Greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.</p>
            </div>
          </article>
          <article className="card">
            <img src={bruchetta} alt="Bruschetta" />
            <div className="card__body">
              <div className="card__title-row">
                <h3>Bruschetta</h3>
                <span className="card__price">$5.99</span>
              </div>
              <p>Our bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.</p>
            </div>
          </article>
          <article className="card">
            <img src={lemonDessert} alt="Lemon dessert" />
            <div className="card__body">
              <div className="card__title-row">
                <h3>Lemon Dessert</h3>
                <span className="card__price">$5.00</span>
              </div>
              <p>This comes straight from grandma's recipe book — every last ingredient sourced and as authentic as can be imagined.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="about">
        <div className="about__text">
          <h2>Little Lemon</h2>
          <h3>Chicago</h3>
          <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint...</p>
        </div>
        <div className="about__images">
          <img src={marioAdrianA} alt="Mario and Adrian" className="about__image about__image--back" />
          <img src={marioAdrianB} alt="Mario and Adrian in the kitchen" className="about__image about__image--front" />
        </div>
      </section>
    </main>
  );
}

export default Main;