import { useEffect, useState, lazy, Suspense } from 'react';
import { initLenis, getLenis, ScrollTrigger, useGSAP, gsap, world } from './lib/motion';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './sections/Hero';
import About from './sections/About';
import Triad from './sections/Triad';
import Work from './sections/Work';
import Practice from './sections/Practice';
import MindGarden from './sections/MindGarden';
import Contact from './sections/Contact';

const Scene = lazy(() => import('./three/Scene'));

/** Each section's data-morph tints the background toward its accent colour. */
function useWorldDirector() {
  useGSAP(() => {
    gsap.utils.toArray('[data-morph]').forEach((el) => {
      const apply = () => (world.morphTarget = parseFloat(el.dataset.morph));
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => self.isActive && apply(),
      });
    });
  });
}

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const lenis = initLenis();
    lenis.stop();
  }, []);

  useWorldDirector();

  useEffect(() => {
    if (!ready) return;
    getLenis()?.start();
    const t = setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => clearTimeout(t);
  }, [ready]);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <Nav ready={ready} />

      <main className="relative z-10">
        <Hero ready={ready} />
        <About />
        <Triad />
        <Work />
        <Practice />
        <MindGarden />
      </main>
      <div className="relative z-10">
        <Contact />
      </div>

      <div
        aria-hidden="true"
        className="grain pointer-events-none fixed inset-0 z-[90] opacity-[0.06] mix-blend-overlay"
      />
    </>
  );
}
