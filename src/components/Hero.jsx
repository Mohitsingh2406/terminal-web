import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA } from '../data/content.js';

gsap.registerPlugin(ScrollTrigger);

const LINES = [
  'We have reinvented the future of logistics through the yard.',
  'AI-native technology that turns the space between your gate and your dock...',
  'into one connected, automated system.'
];

export default function Hero() {
  const pin = useRef(null);
  const video = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const vid = video.current;
      const onMeta = () => {
        ScrollTrigger.create({
          trigger: pin.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            if (!vid?.duration) return;
            vid.currentTime = self.progress * vid.duration * 0.999;
          }
        });
      };
      if (vid) {
        vid.addEventListener('loadedmetadata', onMeta);
        if (vid.readyState >= 1) onMeta();
      }

      gsap.utils.toArray('.hero-line').forEach((el, i) => {
        gsap.fromTo(el,
          { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 40 },
          {
            autoAlpha: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: pin.current,
              start: `${8 + i * 28}% top`,
              end: `${28 + i * 28}% top`,
              scrub: true
            }
          }
        );
        if (i < LINES.length - 1) {
          gsap.to(el, {
            autoAlpha: 0,
            y: -30,
            ease: 'none',
            scrollTrigger: {
              trigger: pin.current,
              start: `${28 + i * 28}% top`,
              end: `${40 + i * 28}% top`,
              scrub: true
            }
          });
        }
      });
    }, pin);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" className="hero" ref={pin}>
      <div className="hero__sticky">
        <video
          ref={video}
          className="hero__video"
          muted
          playsInline
          preload="auto"
          poster={MEDIA.gateStill}
        >
          <source src={MEDIA.hero} type="video/mp4" />
        </video>
        <div className="hero__shade" />
        <p className="hero__hint">SCROLL TO EXPLORE</p>
        <div className="hero__copy">
          {LINES.map((line) => (
            <h2 key={line} className="hero-line">{line}</h2>
          ))}
        </div>
      </div>
    </section>
  );
}
