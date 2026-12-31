import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../../lib/motion';
import { essays } from '../../data/essays';

/** Poet — the poem lights up word by word, then its attribution slides in. */
export default function PoetVisual() {
  const root = useRef(null);

  useGSAP(
    () => {
      const split = new SplitText('[data-poem]', { type: 'words' });
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } })
        .fromTo(
          split.words,
          { opacity: 0.12, filter: 'blur(4px)' },
          { opacity: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.07, ease: 'power2.out' },
        )
        .from('[data-attrib]', { opacity: 0, x: -12, duration: 0.8, ease: 'power3.out' }, '-=0.4');
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex h-full flex-col gap-4 p-4 md:justify-between md:gap-8 md:p-10">
      <div className="eyebrow flex justify-between">
        <span>From the notebook</span>
        <span>Hindi · English</span>
      </div>

      <div className="relative">
        <p data-poem data-cursor="text" className="font-serif text-[clamp(1.3rem,3.2vw,3.2rem)] italic leading-[1.12]">
          Between the lines of code, I find my poetry. In the rush of life, there&rsquo;s always time to reflect.
        </p>
        <p data-attrib className="eyebrow mt-4 flex items-center gap-3">
          <span className="h-px w-8 bg-ember" />
          Aryan · from the Mind Garden
        </p>
      </div>

      <ul className="mt-auto border-t border-bone/10 md:mt-0">
        {essays.map((e) => (
          <li key={e.number} className="flex items-baseline justify-between gap-4 border-b border-bone/10 py-2 md:py-3">
            <span className="flex items-baseline gap-4">
              <span className="font-mono text-[11px] text-ash">{e.number}</span>
              <span className="font-serif text-base md:text-xl">{e.title}</span>
            </span>
            <span className="eyebrow">{e.category}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
