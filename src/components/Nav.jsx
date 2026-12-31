import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, scrollTo, getLenis } from '../lib/motion';
import { navLinks, site } from '../data/site';
import Magnetic from './Magnetic';
import RollText from './RollText';
import LocalTime from './LocalTime';
import Menu from './Menu';
import ThemeToggle from './ThemeToggle';

export default function Nav({ ready }) {
  const root = useRef(null);
  const labelRef = useRef(null);
  const [active, setActive] = useState({ index: 0, name: 'Index' });
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);

  useGSAP(
    () => {
      gsap.set(root.current, { yPercent: -120, opacity: 0 });
      if (!ready) return;
      gsap.to(root.current, { yPercent: 0, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.9 });

      const sections = gsap.utils.toArray(document.querySelectorAll('[data-section]'));
      sections.forEach((el, index) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => self.isActive && setActive({ index, name: el.dataset.section }),
        });
      });

      gsap.utils.toArray(document.querySelectorAll('[data-nav="inverse"]')).forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 48px',
          end: 'bottom 48px',
          onToggle: (self) => setLight(self.isActive),
        });
      });

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => gsap.set('[data-progress]', { scaleX: self.progress }),
      });
    },
    { dependencies: [ready], scope: root },
  );

  useEffect(() => {
    if (!labelRef.current) return;
    gsap.fromTo(labelRef.current, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'expo.out' });
  }, [active.name]);

  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open]);

  const go = (e, href) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollTo(href === '#top' ? 0 : href), open ? 500 : 0);
  };

  return (
    <>
      <header ref={root} className="fixed inset-x-0 top-0 z-50">
        <div className="shell flex items-center justify-between gap-4 py-4 md:py-5">
          <a
            href="#top"
            onClick={(e) => go(e, '#top')}
            className={`group flex items-center gap-3 transition-colors duration-500 ${
              light && !open ? 'text-void' : 'text-bone'
            }`}
            aria-label="Aryan Chaudhary — home"
          >
            <span className="relative grid h-10 w-10 place-items-center rounded-full border border-current/30 font-serif text-xl italic leading-none transition-colors duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-void">
              ac
            </span>
            <span className="hidden flex-col font-mono text-[11px] uppercase leading-tight tracking-[0.16em] sm:flex">
              <RollText>Aryan Chaudhary</RollText>
              <span className="opacity-50">Poet → Builder → Observer</span>
            </span>
          </a>

          <div className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
            <div className="relative flex items-center gap-4 overflow-hidden rounded-full border border-bone/10 bg-coal/60 py-2 pl-2 pr-5 font-mono text-[11px] uppercase tracking-[0.14em] text-bone backdrop-blur-xl">
              <span className="grid h-7 min-w-7 place-items-center rounded-full bg-bone px-2 text-void tabular-nums">
                {String(active.index + 1).padStart(2, '0')}
              </span>
              <span className="relative block h-4 w-28 overflow-hidden">
                <span ref={labelRef} className="absolute inset-0 block">
                  {active.name}
                </span>
              </span>
              <span className="h-3 w-px bg-bone/20" />
              <span className="flex items-center gap-2 text-ash">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ember" />
                </span>
                GGN <LocalTime />
              </span>
              <span data-progress className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ember" />
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden md:block">
              <Magnetic>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-2 rounded-full bg-ember px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-void"
                >
                  <RollText>Let's talk</RollText>
                  <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
                </a>
              </Magnetic>
            </div>
            <Magnetic>
              <ThemeToggle className={`backdrop-blur-xl ${light && !open ? 'text-void' : 'text-bone'}`} />
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => setOpen((v) => !v)}
                className={`group relative grid h-11 w-11 place-items-center rounded-full transition-colors duration-500 md:h-12 md:w-12 ${
                  light && !open ? 'bg-void text-bone' : 'bg-bone text-void'
                }`}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
              >
                <span className="relative block h-3 w-5">
                  <span
                    className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ease-out-expo ${
                      open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0 group-hover:w-3/5'
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-all duration-500 ease-out-expo ${
                      open ? 'bottom-1/2 translate-y-1/2 -rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      <Menu open={open} onClose={() => setOpen(false)} onNavigate={go} links={navLinks} />
    </>
  );
}
