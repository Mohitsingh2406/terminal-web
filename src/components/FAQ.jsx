import { useState } from 'react';
import { FAQS } from '../data/content.js';

const TABS = Object.keys(FAQS);

export default function FAQ() {
  const [tab, setTab] = useState(TABS[0]);
  const [open, setOpen] = useState(0);
  const items = FAQS[tab];

  return (
    <section className="faq" id="faq">
      <h2 className="display-heading">FAQs</h2>
      <p className="lede">Here are the most common questions teams have before getting started with Terminal.</p>
      <div className="faq__tabs">
        {TABS.map((name) => (
          <button
            key={name}
            type="button"
            className={tab === name ? 'is-active' : ''}
            onClick={() => { setTab(name); setOpen(0); }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="faq__list">
        {items.map(([q, a], i) => (
          <div className={`faq-item ${open === i ? 'is-open' : ''}`} key={q}>
            <button type="button" onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{q}</span>
              <b>{open === i ? '−' : '+'}</b>
            </button>
            {open === i && <p>{a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
