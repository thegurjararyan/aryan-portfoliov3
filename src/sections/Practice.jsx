import { useRef } from 'react';
import { gsap, useGSAP, world } from '../lib/motion';
import { experience, skills } from '../data/site';
import { credentials } from '../data/credentials';

function Marquee({ items, reverse }) {
  return (
    <div className="mask-fade-x flex overflow-hidden border-y border-bone/10 py-3 md:py-5">
      <div data-marquee={reverse ? 'rev' : 'fwd'} className="flex shrink-0 items-center gap-10 pr-10">
        {[...items, ...items].map((s, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap font-serif text-[clamp(1.6rem,4.5vw,4.5rem)] leading-none"
          >
            <span className={i % 2 ? 'italic text-bone/40' : ''}>{s}</span>
            <span className="text-[0.4em] text-ember">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Practice() {
  const root = useRef(null);

  useGSAP(
    () => {
      const loops = gsap.utils.toArray('[data-marquee]').map((el) => {
        const rev = el.dataset.marquee === 'rev';
        return gsap.fromTo(
          el,
          { xPercent: rev ? -50 : 0 },
          { xPercent: rev ? 0 : -50, duration: 40, ease: 'none', repeat: -1 },
        );
      });
      // marquee speed reacts to scroll velocity
      const tick = () => {
        const v = Math.min(Math.abs(world.velocity), 60);
        const ts = 1 + v * 0.18;
        loops.forEach((l) => l.timeScale(gsap.utils.interpolate(l.timeScale(), ts, 0.1)));
      };
      gsap.ticker.add(tick);

      gsap.utils.toArray('[data-row]').forEach((row) => {
        gsap.from(row, {
          y: 50,
          opacity: 0,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: row, start: 'top 88%', once: true },
        });
      });

      gsap.from('[data-practice-title] > *', {
        yPercent: 160,
        duration: 1.3,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-practice-title]', start: 'top 80%', once: true },
      });

      return () => gsap.ticker.remove(tick);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="practice" data-section="Practice" data-morph="3" className="relative py-20 md:py-48">
      <div className="shell">
        <div className="mb-8 flex items-center gap-4 md:mb-16">
          <span className="eyebrow text-ember">(04)</span>
          <span className="h-px flex-1 bg-bone/10" />
          <span className="eyebrow">Practice &amp; experience</span>
        </div>

        <h2 data-practice-title className="display mb-10 text-[clamp(2.8rem,9vw,10rem)] md:mb-28">
          <span className="split-line block">
            <span className="block">Where the</span>
          </span>
          <span className="split-line block">
            <span className="block">
              <span className="italic text-saffron">work</span> happens.
            </span>
          </span>
        </h2>

        <ul className="border-t border-bone/10">
          {experience.map((e) => (
            <li
              data-row
              key={e.org}
              className="group relative grid grid-cols-1 gap-4 overflow-hidden border-b border-bone/10 py-6 md:grid-cols-12 md:gap-8 md:py-14"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-bone transition-transform duration-700 ease-out-expo group-hover:scale-y-100" />
              <div className="relative eyebrow transition-colors duration-500 group-hover:text-void/60 md:col-span-2">
                {e.period}
              </div>
              <div className="relative transition-colors duration-500 group-hover:text-void md:col-span-5">
                <h3 className="font-serif text-[clamp(1.7rem,3.6vw,3.6rem)] leading-none tracking-tight">{e.org}</h3>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ash transition-colors duration-500 group-hover:text-void/60">
                  {e.role} · {e.client}
                </p>
              </div>
              <ul className="relative flex flex-col gap-2 text-[14px] leading-relaxed text-bone/60 transition-colors duration-500 group-hover:text-void/80 md:col-span-5">
                {e.points.map((pt, idx) => (
                  <li key={pt} className={`gap-3 ${idx > 0 ? 'hidden md:flex' : 'flex'}`}>
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16 flex flex-col gap-0 md:mt-40">
        <div className="shell mb-5 flex items-center justify-between md:mb-8">
          <span className="eyebrow">Toolkit</span>
          <span className="eyebrow hidden sm:inline">Scroll faster — it notices</span>
        </div>
        {skills.map((row, i) => (
          <Marquee key={i} items={row} reverse={i % 2 === 1} />
        ))}
      </div>

      <div id="credentials" className="shell mt-16 md:mt-40">
        <div className="mb-6 flex items-end justify-between gap-6 md:mb-10">
          <h3 className="display text-[clamp(2.2rem,6vw,6rem)]">
            Proof<span className="italic text-glacier">,</span> on paper.
          </h3>
          <span className="eyebrow hidden md:block">Certifications · Publication · Education</span>
        </div>
        <ul className="border-t border-bone/10">
          {credentials.map((c) => (
            <li data-row key={c.id}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-12 items-baseline gap-4 border-b border-bone/10 py-4 transition-colors duration-500 hover:border-bone/40 md:py-8"
              >
                <span className="eyebrow col-span-12 md:col-span-2">{c.kind}</span>
                <span className="col-span-10 font-serif text-[clamp(1.15rem,2.4vw,2.3rem)] leading-tight transition-transform duration-700 ease-out-expo group-hover:translate-x-3 group-hover:italic md:col-span-6">
                  {c.title}
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ash md:col-span-2 md:block">
                  {c.issuer}
                </span>
                <span className="col-span-2 flex items-center justify-end gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ash md:col-span-2">
                  <span className="hidden md:inline">{c.date}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-bone/20 text-bone transition-all duration-500 group-hover:rotate-45 group-hover:border-ember group-hover:bg-ember group-hover:text-void">
                    ↗
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
