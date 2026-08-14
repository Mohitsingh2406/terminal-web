import { useState } from 'react';

const FIELDS = [
  ['name', 'Full Name *', 'John Doe', true],
  ['role', 'Role or position *', 'Project manager', true],
  ['phone', 'Phone number', '(323) 555-0147', false],
  ['email', 'Email *', 'name@email.com', true],
  ['company', 'Company name *', 'Acme', true]
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [help, setHelp] = useState('');
  const valid = help.length > 0;

  return (
    <section className="contact" id="contact">
      <div className="contact__copy">
        <h2>Contact us and we will be in touch</h2>
        <h3>same day, your way</h3>
        <p>Fill out the form, and we’ll be happy to discuss how Terminal can help you with your yard of the future:</p>
        <ul>
          <li>30-minute demo</li>
          <li>Needs discovery call</li>
          <li>Yard ROI assessment</li>
        </ul>
        <p className="trusted">Trusted by those in the know.</p>
      </div>
      <form className="contact__form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        {FIELDS.map(([key, label, placeholder, required]) => (
          <label key={key}>
            {label}
            <input name={key} required={required} placeholder={placeholder} />
          </label>
        ))}
        <label>
          How Can We Help? *
          <select required value={help} onChange={(e) => setHelp(e.target.value)}>
            <option value="" disabled>Select options</option>
            <option>Schedule a 30-minute meeting with a yard expert</option>
            <option>Schedule a YOS™ Demo</option>
            <option>Arrange ROI consultation</option>
            <option>Set Up a 2-Day Proof of Value on site</option>
            <option>Something else</option>
          </select>
        </label>
        <button className="btn btn-lime" type="submit" disabled={!valid}>{sent ? 'SENT' : 'SUBMIT'}</button>
      </form>
    </section>
  );
}
