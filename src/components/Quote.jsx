import { MEDIA } from '../data/content.js';

export default function Quote() {
  return (
    <section className="quote">
      <p className="kicker">Built by the Industry</p>
      <h2 className="display-heading">Built by logistics leaders who want a new industry standard in the yard</h2>
      <div className="quote__layout">
        <img src={MEDIA.quote} alt="" />
        <blockquote>
          <p>“We have not seen this kind of accuracy with computer-vision technology… this is a significant milestone in the race to modernize the yard.”</p>
          <footer>
            <strong>Karen Jones</strong>
            <span>Head of New Product</span>
            <span>Ryder System, Inc.</span>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
