import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/motion';

const LINES = [
  { kind: 'cmd', text: 'docker build -t mango-api .' },
  { kind: 'out', text: 'built 3f9a1c · flask + tensorflow' },
  { kind: 'cmd', text: 'git push origin main' },
  { kind: 'out', text: 'CI · test ✓  build ✓  deploy ✓' },
  { kind: 'cmd', text: 'curl -s trust.live/health' },
  { kind: 'ok', text: '200 OK · 5,000+ users · 0 downtime' },
  { kind: 'cmd', text: 'tracker --week' },
  { kind: 'ok', text: '100+ apps/week · 95% precision' },
];

/** Builder — a terminal that types out a deploy, then loops while visible. */
export default function BuilderVisual({ focused }) {
  const root = useRef(null);
  const tlRef = useRef(null);

  useGSAP(
    () => {
      const lines = gsap.utils.toArray('[data-term-line]');
      gsap.set(lines, { clipPath: 'inset(0 100% 0 0)' });

      const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 2.4 });
      tlRef.current = tl;
      lines.forEach((line) => {
        const len = line.textContent.length;
        const isCmd = line.dataset.kind === 'cmd';
        tl.to(line, {
          clipPath: 'inset(0 0% 0 0)',
          duration: isCmd ? len * 0.045 : 0.25,
          ease: isCmd ? `steps(${len})` : 'power2.out',
        }).to({}, { duration: isCmd ? 0.35 : 0.2 });
      });
      tl.to(lines, { opacity: 0, duration: 0.5, delay: 1.4 }).set(lines, { clipPath: 'inset(0 100% 0 0)', opacity: 1 });

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top 80%',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      });
    },
    { scope: root },
  );

  // replay from the first line whenever this card becomes the focused one
  useEffect(() => {
    if (focused && tlRef.current) tlRef.current.restart();
  }, [focused]);

  return (
    <div ref={root} className="flex h-full flex-col p-3 md:p-6">
      <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-bone/10 bg-void/70">
        <div className="flex items-center gap-2 border-b border-bone/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-ember/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-saffron/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-glacier/80" />
          <span className="eyebrow ml-3">aryan@prod — zsh</span>
        </div>
        <div className="flex flex-1 flex-col gap-1 p-3.5 font-mono text-[10.5px] leading-relaxed md:gap-2.5 md:p-6 md:text-[13.5px]">
          {LINES.map((l, i) => (
            <div key={i} className="flex gap-3">
              <span className={l.kind === 'cmd' ? 'text-saffron' : 'text-ash'}>{l.kind === 'cmd' ? '❯' : ' '}</span>
              <span
                data-term-line
                data-kind={l.kind}
                className={`whitespace-nowrap ${
                  l.kind === 'cmd' ? 'text-bone' : l.kind === 'ok' ? 'text-glacier' : 'text-bone/55'
                }`}
              >
                {l.text}
              </span>
            </div>
          ))}
          <div className="mt-1 flex gap-3 text-saffron lg:mt-auto">
            ❯ <span className="inline-block h-[1.1em] w-2 animate-pulse bg-saffron" />
          </div>
        </div>
      </div>
    </div>
  );
}
