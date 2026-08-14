import { FEATURES } from '../data/content.js';

export default function WhyTerminal() {
  return (
    <section className="why" id="about">
      <p className="kicker">Why Terminal</p>
      <h2 className="display-heading">Introducing the Terminal Yard Operating System</h2>
      <p className="lede">
        The Terminal Yard Operating System™ (YOS™) uses computer vision and autonomous decision intelligence
        to turn chaotic, manually run yards into self-aware logistics environments. Its key benefits include:
      </p>
      <FeaturesSteps />
    </section>
  );
}

function FeaturesSteps() {
  return (
    <div className="steps">
      {FEATURES.map((item) => (
        <article className="step" key={item.num}>
          <div className="step__num" aria-hidden="true">
            <span>{item.num[0]}</span>
            <span>{item.num[1]}</span>
          </div>
          <div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
