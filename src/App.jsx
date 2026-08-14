import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import LogoWall from './components/LogoWall.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import ROICalculator from './components/ROICalculator.jsx';
import WhyTerminal from './components/WhyTerminal.jsx';
import Platform from './components/Platform.jsx';
import Quote from './components/Quote.jsx';
import Contact from './components/Contact.jsx';
import FAQ from './components/FAQ.jsx';
import Footer from './components/Footer.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useLayoutEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const ticker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.display-heading, .lede, .product-card, .step, .platform-card, .quote__layout, .roi__card, .contact, .faq-item').forEach((el) => {
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        });
      });
      gsap.utils.toArray('.logo-cell').forEach((el, i) => {
        gsap.from(el, {
          opacity: 0,
          y: 16,
          duration: 0.5,
          delay: (i % 5) * 0.05,
          scrollTrigger: { trigger: '.logo-grid', start: 'top 85%' }
        });
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <LogoWall />
        <ProductGrid />
        <ROICalculator />
        <WhyTerminal />
        <Platform />
        <Quote />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
