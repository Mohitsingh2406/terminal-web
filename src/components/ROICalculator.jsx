import { useMemo, useState } from 'react';
import { calcSavings } from '../data/content.js';

const FIELDS = [
  ['gates', 'Number of gates', 'e.g. 2'],
  ['shifts', 'Shifts per day', 'e.g. 3'],
  ['days', 'Operating days per week', 'e.g. 6'],
  ['spotters', 'Spotters per shift', 'e.g. 3'],
  ['checkins', 'Check-ins per day', 'e.g. 45'],
  ['wage', 'Blended hourly wage', 'Please Enter']
];

export default function ROICalculator() {
  const [form, setForm] = useState({
    gates: 2, shifts: 3, days: 6, spotters: 3, checkins: 45, wage: 28, demurrage: 4
  });
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const result = useMemo(() => calcSavings(form), [form]);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: Number(e.target.value) || 0 }));

  return (
    <section className="roi" id="calculator">
      <p className="kicker">Yard Efficiency Calcultor</p>
      <h2 className="display-heading">What&apos;s your yard costing you?</h2>
      <div className="roi__card">
        <span className="roi__badge">Calculator</span>
        <div className="roi__grid">
          <div>
            <h3>Tell us about your yard:</h3>
            <div className="roi__fields">
              {FIELDS.map(([key, label, placeholder]) => (
                <label key={key}>
                  {label}
                  <span className="field">
                    {key === 'wage' && <em>$</em>}
                    <input
                      type="number"
                      min="0"
                      value={form[key]}
                      placeholder={placeholder}
                      onChange={set(key)}
                    />
                  </span>
                </label>
              ))}
            </div>
            <label className="roi__range">
              How significant are your annual detention and demurrage costs?
              <input
                type="range"
                min="1"
                max="10"
                value={form.demurrage}
                onChange={set('demurrage')}
                aria-label="Demurrage volume from low to high"
              />
              <div className="range-labels"><span>1 - LOW</span><span>5 - MEDIUM</span><span>10 - HIGH</span></div>
            </label>
          </div>
          <div className="roi__result">
            <p>With Terminal your yard saves</p>
            <strong>$ {result.total.toLocaleString()}</strong>
            <span className="est">Est. Savings: {result.pct}%</span>
            <p className="cat-title">Estimated annual savings by category:</p>
            <ul>
              <li><span>Labor Savings (Gate, Traffic, Dispatch, Yard Check):</span><b>${result.labor.toLocaleString()}</b></li>
              <li><span>Spotter Savings (Drivers and Unit Leases):</span><b>${result.spotter.toLocaleString()}</b></li>
              <li><span>Detention &amp; Demurrage Savings:</span><b>${result.detention.toLocaleString()}</b></li>
            </ul>
            <div className="roi__more">
              <p>Want to know more?</p>
              <p>Enter your work email below if you would like to run a custom ROI analysis with one of our team of yard experts.</p>
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <label>
                  Work Email
                  <input required type="email" placeholder="name@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>
                <button className="btn btn-lime" disabled={!email} type="submit">{sent ? 'SENT' : 'SUBMIT'}</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
