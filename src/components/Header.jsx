import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';
import { NAV } from '../data/content.js';

export default function Header() {
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [phone, setPhone] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', mobile);
  }, [mobile]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-header__inner">
        <a href="#top" className="logo-link" aria-label="Go to homepage">
          <Logo />
        </a>

        <nav className={`main-nav ${mobile ? 'is-open' : ''}`} aria-label="Main">
          {Object.entries(NAV).map(([key, menu]) => (
            <div
              key={key}
              className={`nav-item ${open === key ? 'is-open' : ''}`}
              onMouseEnter={() => setOpen(key)}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                type="button"
                aria-expanded={open === key}
                onClick={() => setOpen(open === key ? null : key)}
              >
                {menu.label}
                <Caret />
              </button>
              <div className="mega">
                {menu.columns.map((col) => (
                  <div key={col.title}>
                    <p className="mega__title">{col.title}</p>
                    {col.links.map((link) => (
                      <a key={link} href="#platform" onClick={() => { setOpen(null); setMobile(false); }}>
                        {link}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <a href="#about" className="nav-plain" onClick={() => setMobile(false)}>About</a>
        </nav>

        <div className="header-actions">
          <div className="phone-wrap">
            <button type="button" className="icon-btn" aria-label="Show phone number" onClick={() => setPhone((v) => !v)}>
              <PhoneIcon />
            </button>
            {phone && (
              <div className="phone-pop">
                <a href="tel:+17372795032">+1 (737) 279-5032</a>
              </div>
            )}
          </div>
          <a className="btn btn-lime" href="#platform">EXPLORE PRODUCT</a>
          <a className="btn btn-white" href="#contact">REQUEST DEMO</a>
          <a className="btn btn-gray" href="#contact">CONTACT US</a>
          <button type="button" className="menu-toggle" aria-label="Menu" onClick={() => setMobile((v) => !v)}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}

function Caret() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7.2 3.5h2.3l1.1 3.2-1.5 1.1a12.6 12.6 0 0 0 5.1 5.1l1.1-1.5 3.2 1.1v2.3c0 .9-.7 1.6-1.6 1.6C9.8 16.4 3.6 10.2 3.6 5.1 3.6 4.2 4.3 3.5 5.2 3.5H7.2Z" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
