import { useEffect, useMemo, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/motion';

const EVENTS = [
  { time: '02:14', level: 'ERR', text: 'batch job failed · Airflow', tone: 'text-ember' },
  { time: '02:16', level: 'LOG', text: 'Splunk: upstream schema drift', tone: 'text-saffron' },
  { time: '02:22', level: 'RCA', text: 'root cause: null currency code', tone: 'text-bone' },
  { time: '02:31', level: 'OK', text: 'rerun · SLA met · RCA filed', tone: 'text-glacier' },
];

// A latency trace with one incident spike, drawn twice so it can loop seamlessly.
function useTrace(points = 48) {
  return useMemo(() => {
    const ys = Array.from({ length: points }, (_, i) => {
      const base = 62 + Math.sin(i * 0.7) * 6 + Math.sin(i * 1.9) * 3;
      return i === 30 ? 14 : i === 31 ? 30 : i === 29 ? 48 : base;
    });
    ys[points - 1] = ys[0];
    const step = 200 / (points - 1);
    const line = ys.map((y, i) => `${i ? 'L' : 'M'}${(i * step).toFixed(1)} ${y.toFixed(1)}`).join(' ');
    return line;
  }, [points]);
}

/** Observer — a calm monitoring panel: a radar sweep, a live trace and an incident timeline. */
export default function ObserverVisual({ focused }) {
  const root = useRef(null);
  const tlRef = useRef(null);
  const trace = useTrace();

  useGSAP(
    () => {
      const rows = gsap.utils.toArray('[data-event]');
      const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 2 });
      tlRef.current = tl;
      tl.set(rows, { opacity: 0, x: -12 });
      rows.forEach((r) => tl.to(r, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, '+=0.7'));
      tl.to(rows, { opacity: 0, duration: 0.5, delay: 2.2 });

      const loop = gsap.to('[data-trace]', { xPercent: -50, duration: 14, ease: 'none', repeat: -1, paused: true });

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top 80%',
        end: 'bottom top',
        onToggle: (self) => {
          if (self.isActive) {
            tl.play();
            loop.play();
          } else {
            tl.pause();
            loop.pause();
          }
        },
      });
    },
    { scope: root },
  );

  // replay from the first line whenever this card becomes the focused one
  useEffect(() => {
    if (focused && tlRef.current) tlRef.current.restart();
  }, [focused]);

  return (
    <div ref={root} className="grid h-full grid-rows-[auto_1fr] gap-2.5 p-3 md:gap-4 md:p-6">
      <div className="grid grid-cols-[auto_1fr] items-center gap-5 rounded-[18px] border border-bone/10 bg-void/60 p-4">
        <div className="relative h-16 w-16 overflow-hidden rounded-full border border-glacier/30 md:h-28 md:w-28">
          <div className="absolute inset-[18%] rounded-full border border-glacier/20" />
          <div className="absolute inset-[38%] rounded-full border border-glacier/20" />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, color-mix(in oklab, var(--color-glacier) 45%, transparent) 50deg, transparent 52deg)',
              animation: 'spin-slow 4s linear infinite',
            }}
          />
          <span className="absolute left-[64%] top-[30%] h-1.5 w-1.5 animate-ping rounded-full bg-ember" />
        </div>
        <div className="min-w-0">
          <div className="eyebrow mb-2 flex justify-between">
            <span>p95 latency · prod</span>
            <span className="text-glacier">● live</span>
          </div>
          <div className="overflow-hidden">
            <svg
              data-trace
              viewBox="0 0 400 80"
              className="h-12 w-[200%] md:h-20"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d={trace}
                fill="none"
                stroke="var(--color-glacier)"
                strokeWidth="1.4"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={trace}
                transform="translate(200 0)"
                fill="none"
                stroke="var(--color-glacier)"
                strokeWidth="1.4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex flex-col rounded-[18px] border border-bone/10 bg-void/60 p-4 md:p-5">
        <div className="eyebrow mb-3 flex justify-between">
          <span>
            Incident<span className="hidden sm:inline"> timeline</span> · illustrative
          </span>
          <span>ServiceNow</span>
        </div>
        <ul className="flex flex-col gap-1.5 font-mono text-[10.5px] md:gap-2.5 md:text-[13px]">
          {EVENTS.map((e) => (
            <li
              data-event
              key={e.time}
              className="grid grid-cols-[2.8rem_2.2rem_1fr] md:grid-cols-[3.2rem_2.6rem_1fr] gap-2"
            >
              <span className="text-ash">{e.time}</span>
              <span className={e.tone}>{e.level}</span>
              <span className="text-bone/75">{e.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
