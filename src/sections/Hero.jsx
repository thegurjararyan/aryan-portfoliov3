import { useRef, useState, useEffect } from 'react';
import { gsap, SplitText, useGSAP, scrollTo } from '../lib/motion';
import { triad } from '../data/site';
import Magnetic from '../components/Magnetic';
import { assetUrl } from '../lib/assetUrl';

export default function Hero({ ready }) {
  const root = useRef(null);
  const [role, setRole] = useState(0);

  useEffect(() => {
    if (!ready) return;
    const id = setInterval(() => setRole((r) => (r + 1) % triad.length), 2200);
    return () => clearInterval(id);
  }, [ready]);

  useGSAP(
    () => {
      const first = new SplitText('[data-name="first"]', {
        type: 'chars',
        charsClass: 'inline-block will-change-transform',
      });
      const last = new SplitText('[data-name="last"]', {
        type: 'chars',
        charsClass: 'inline-block will-change-transform',
      });
      gsap.set([first.chars, last.chars], { yPercent: 160 });
      gsap.set('[data-hero-fade]', { opacity: 0, y: 24 });
      gsap.set('[data-hero-line]', { scaleX: 0 });

      if (!ready) return;

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
      tl.to(first.chars, { yPercent: 0, duration: 1.6, stagger: 0.045 })
        .to(last.chars, { yPercent: 0, duration: 1.6, stagger: 0.035 }, '<0.12')
        .to('[data-hero-line]', { scaleX: 1, duration: 1.4, ease: 'expo.inOut' }, '<0.3')
        .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, '<0.4');

      // scroll-linked exit: the name pulls apart as you leave the hero
      const exit = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      exit
        .to('[data-name="first"]', { xPercent: -18, ease: 'none' }, 0)
        .to('[data-name="last"]', { xPercent: 14, ease: 'none' }, 0)
        .to('[data-hero-inner]', { opacity: 0, yPercent: -12, ease: 'none' }, 0);
    },
    { dependencies: [ready], scope: root },
  );

  const current = triad[role];

  return (
    <section
      ref={root}
      id="top"
      data-section="Index"
      data-morph="0"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-6 pt-24 md:pb-10 md:pt-28"
    >
      <div data-hero-inner className="shell relative flex flex-1 flex-col justify-between">
        <div className="grid grid-cols-2 gap-6 pt-2 md:grid-cols-4 md:pt-4">
          <p data-hero-fade className="eyebrow leading-relaxed">
            Software engineer
            <br />
            <span className="text-bone/80">&amp; AI practitioner</span>
          </p>
          <p data-hero-fade className="eyebrow hidden leading-relaxed md:block">
            Now
            <br />
            <span className="text-bone/80">Associate SWE · Accenture</span>
          </p>
          <p data-hero-fade className="eyebrow hidden leading-relaxed md:block">
            Published
            <br />
            <span className="text-bone/80">Springer Nature · CCIS</span>
          </p>
          <p data-hero-fade className="eyebrow text-right leading-relaxed">
            Based in
            <br />
            <span className="text-bone/80">Gurugram, India</span>
          </p>
        </div>

        <div className="flex flex-1 items-end pb-3 md:items-center md:py-10">
          <div
            data-hero-fade
            className="flex items-baseline gap-3 font-serif text-[clamp(1.4rem,2.6vw,2.4rem)] italic text-bone/80"
          >
            <span>I am a</span>
            <span className="relative inline-block min-w-[6.5ch]">
              {triad.map((t, i) => (
                <span
                  key={t.word}
                  className="absolute left-0 top-0 transition-all duration-700 ease-out-expo"
                  style={{
                    color: t.color,
                    opacity: i === role ? 1 : 0,
                    filter: `blur(${i === role ? 0 : 8}px)`,
                    transform: `translateY(${i === role ? 0 : 30}%)`,
                  }}
                >
                  {t.word.toLowerCase()}.
                </span>
              ))}
              <span className="invisible">observer.</span>
            </span>
          </div>
        </div>

        <div>
          <h1 className="sr-only">Aryan Chaudhary — Poet, Builder, Observer</h1>
          <div aria-hidden="true" className="display select-none text-[clamp(4.5rem,17.5vw,22rem)]">
            <div className="split-line">
              <div data-name="first" className="whitespace-nowrap">
                Aryan
              </div>
            </div>
            <div className="split-line -mt-[0.04em] text-right">
              <div data-name="last" className="whitespace-nowrap italic">
                Chaudhary<span className="not-italic text-ember">.</span>
              </div>
            </div>
          </div>

          <div data-hero-line className="mt-4 h-px origin-left bg-bone/15 md:mt-8" />

          <div className="mt-4 grid grid-cols-1 items-end gap-5 md:mt-5 md:grid-cols-12 md:gap-6">
            <p
              data-hero-fade
              className="max-w-md text-[14px] leading-relaxed text-bone/70 md:col-span-5 md:text-[15px]"
            >
              I build production systems — <span className="text-bone">5,000+ users served</span> — and I study the AI
              inside them. Reading Naval, Harari, Osho. Writing when it comes.
            </p>

            <button
              data-hero-fade
              onClick={() => scrollTo('#about')}
              className="group hidden items-center justify-center gap-3 md:col-span-2 md:col-start-6 md:flex"
            >
              <span className="relative h-10 w-6 rounded-full border border-bone/30">
                <span className="absolute left-1/2 top-2 h-2 w-[2px] -translate-x-1/2 animate-bounce rounded bg-ember" />
              </span>
              <span className="eyebrow group-hover:text-bone">Scroll</span>
            </button>

            <div data-hero-fade className="flex items-center gap-2 md:hidden">
              <a
                href={assetUrl('resume.pdf')}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-bone/20 font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                Résumé ↓
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ember font-mono text-[11px] uppercase tracking-[0.14em] text-void"
              >
                Let&rsquo;s talk ↗
              </a>
            </div>

            <div data-hero-fade className="hidden items-center gap-3 md:col-span-5 md:flex md:justify-end">
              <span
                className="h-2 w-2 rounded-full transition-colors duration-700"
                style={{ backgroundColor: current.color }}
              />
              <span className="eyebrow">{current.line}</span>
              <Magnetic className="ml-auto md:ml-4">
                <a
                  href={assetUrl('resume.pdf')}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-24 w-24 place-items-center rounded-full border border-bone/20 text-center font-mono text-[10px] uppercase leading-tight tracking-[0.14em] transition-colors duration-500 hover:border-ember hover:bg-ember hover:text-void"
                >
                  <span>
                    Résumé
                    <br />↓
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
