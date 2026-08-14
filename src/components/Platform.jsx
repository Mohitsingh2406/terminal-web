import { useState } from 'react';
import { PLATFORM } from '../data/content.js';

export default function Platform() {
  const [active, setActive] = useState(0);
  const slide = PLATFORM[active];

  return (
    <section className="platform" id="platform">
      <p className="kicker">Platform</p>
      <h3 className="display-heading">
        One Modular Platform<br />Infinite Possibilities
      </h3>
      <p className="lede">
        Build your Yard Operating System on application at a time. From gate to dock, start with the
        application you need most and then expands as your needs grow. Terminal is designed to automate
        workflows, optimize worker productivity, and deliver maximum visibility of every asset and movement in the yard.
      </p>

      <div className="platform__tabs" role="tablist">
        {PLATFORM.map((item, i) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={i === active ? 'is-active' : ''}
            onClick={() => setActive(i)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="platform__stage">
        <button type="button" className="carousel-btn" disabled={active === 0} onClick={() => setActive((n) => n - 1)} aria-label="Scroll carousel left">‹</button>
        <article className="platform-card">
          <div className="platform-card__copy">
            <p className="mono-eyebrow">{slide.label}</p>
            <h4>{slide.title}</h4>
            <p>{slide.body}</p>
            <a href="#contact">More →</a>
          </div>
          <div className="platform-card__media">
            <video key={slide.video} autoPlay muted loop playsInline poster={slide.media}>
              <source src={slide.video} type="video/mp4" />
            </video>
          </div>
        </article>
        <button type="button" className="carousel-btn" disabled={active === PLATFORM.length - 1} onClick={() => setActive((n) => n + 1)} aria-label="Scroll carousel right">›</button>
      </div>

      <div className="platform__rail">
        {PLATFORM.map((item, i) => (
          <button
            key={item.key}
            type="button"
            className={`rail-card ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span>{item.label}</span>
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>
    </section>
  );
}
