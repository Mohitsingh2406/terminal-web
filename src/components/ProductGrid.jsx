import { PRODUCTS } from '../data/content.js';

export default function ProductGrid() {
  return (
    <section className="product-grid" id="start">
      <h2 className="display-heading">Fix one yard problem today. Expand on your timetable.</h2>
      <div className="product-grid__grid">
        {PRODUCTS.map((card) => (
          <article className="product-card" key={card.title}>
            <div>
              <p className="mono-eyebrow">{card.eyebrow}</p>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
            <a className="btn btn-ghost" href={card.href}>{card.cta}</a>
            <div className="product-card__media">
              <img src={card.image} alt="" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
