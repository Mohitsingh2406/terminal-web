import { LOGOS } from '../data/content.js';

export default function LogoWall() {
  return (
    <section className="logo-wall">
      <div className="blueprint" aria-hidden="true" />
      <h2 className="display-heading">Powering the yards behind the brands you know</h2>
      <div className="logo-grid">
        {LOGOS.map(([name, src]) => (
          <div className="logo-cell" key={name}>
            <img src={src} alt={name} />
          </div>
        ))}
      </div>
    </section>
  );
}
