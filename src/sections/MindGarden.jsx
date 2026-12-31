import { useRef } from 'react';
import { gsap, SplitText, useGSAP, finePointer } from '../lib/motion';
import { essays } from '../data/essays';
import { site } from '../data/site';
import Magnetic from '../components/Magnetic';
import { assetUrl } from '../lib/assetUrl';

export default function MindGarden() {
  const root = useRef(null);
  const card = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '[data-paper]',
        { clipPath: 'inset(8% 5% 0% 5% round 48px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: true },
        },
      );

      const split = new SplitText('[data-garden-title]', { type: 'lines,chars', linesClass: 'split-line' });
      gsap.from(split.chars, {
        yPercent: 160,
        rotate: 6,
        duration: 1.4,
        stagger: 0.025,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-garden-title]', start: 'top 80%', once: true },
      });

      const quote = new SplitText('[data-garden-quote]', { type: 'words' });
      gsap.fromTo(
        quote.words,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-garden-quote]', start: 'top 80%', end: 'bottom 55%', scrub: true },
        },
      );

      gsap.from('[data-essay]', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-essays]', start: 'top 85%', once: true },
      });

      gsap.fromTo(
        card.current,
        { rotate: -6, yPercent: 20 },
        {
          rotate: 3,
          yPercent: -10,
          ease: 'none',
          scrollTrigger: { trigger: card.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    },
    { scope: root },
  );

  const tilt = (e) => {
    if (!finePointer) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(e.currentTarget.firstElementChild, {
      rotateY: x * 14,
      rotateX: -y * 14,
      duration: 0.8,
      ease: 'expo.out',
      transformPerspective: 900,
    });
  };
  const untilt = (e) =>
    gsap.to(e.currentTarget.firstElementChild, { rotateX: 0, rotateY: 0, duration: 1.2, ease: 'elastic.out(1, 0.4)' });

  return (
    <section ref={root} id="garden" data-section="Mind Garden" data-nav="inverse" className="relative">
      <div data-paper className="relative overflow-hidden bg-paper py-20 text-void md:py-44">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply" />

        <div className="shell relative">
          <div className="mb-8 flex items-center gap-4 md:mb-16">
            <span className="eyebrow text-ember">(05)</span>
            <span className="h-px flex-1 bg-void/15" />
            <span className="eyebrow text-void/50">A page turn — the writing</span>
          </div>

          <div className="grid grid-cols-1 gap-10 md:gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 data-garden-title className="display text-[clamp(3.4rem,12vw,13rem)]">
                The Mind <span className="italic text-ember">Garden.</span>
              </h2>

              <blockquote
                data-garden-quote
                className="mt-8 max-w-3xl font-serif text-[clamp(1.4rem,3.2vw,3.2rem)] italic leading-[1.1] md:mt-14"
              >
                &ldquo;Between the lines of code, I find my poetry. In the rush of life, there&rsquo;s always time to
                reflect.&rdquo;
              </blockquote>

              <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-void/65 md:mt-10 md:text-[15px]">
                Aryan Archives is my digital garden — a sanctuary where technology meets humanity. Poetry, essays, AI
                observations, philosophical notes. The <span className="font-serif text-lg italic">&amp;</span> in
                &lsquo;developer &amp; thinker&rsquo;.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {['On AI', 'On Consciousness', 'On Building'].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-void/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-void/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-10 md:gap-14 lg:col-span-5">
              <a
                href={site.archives}
                target="_blank"
                rel="noreferrer"
                data-cursor="view"
                data-cursor-label="Enter"
                onPointerMove={tilt}
                onPointerLeave={untilt}
                className="block"
              >
                <div
                  ref={card}
                  className="relative overflow-hidden rounded-[22px] bg-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.4)] will-change-transform"
                >
                  <img
                    src={assetUrl('archives-preview.jpg')}
                    alt="Aryan Archives website preview"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="flex items-center justify-between px-5 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-snow">
                    <span>aryanarchives.vercel.app</span>
                    <span className="text-ember">Live ↗</span>
                  </div>
                </div>
              </a>

              <div data-essays>
                <div className="eyebrow mb-4 text-void/50">Latest from the garden</div>
                <ul className="border-t border-void/15">
                  {essays.map((e) => (
                    <li key={e.number} data-essay>
                      <a
                        href={site.archives}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-baseline justify-between gap-4 border-b border-void/15 py-4"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] text-void/40">{e.number}</span>
                          <span className="font-serif text-xl leading-tight transition-all md:text-2xl duration-500 ease-out-expo group-hover:translate-x-2 group-hover:italic group-hover:text-ember">
                            {e.title}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-void/50">
                          {e.category}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <Magnetic className="self-start">
                <a
                  href={site.archives}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-28 w-28 place-items-center rounded-full bg-void md:h-36 md:w-36 text-center font-mono text-[11px] uppercase leading-snug tracking-[0.14em] text-bone transition-colors duration-500 hover:bg-ember hover:text-void"
                >
                  <span>
                    Enter the
                    <br />
                    garden ↗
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
