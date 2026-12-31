import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion';
import { assetUrl } from '../lib/assetUrl';

const ASSETS = [
  assetUrl('hero-portrait.jpg'),
  assetUrl('project-job-tracker.jpg'),
  assetUrl('project-trust.png'),
  assetUrl('project_rag_chat.jpg'),
  assetUrl('archives-preview.jpg'),
];

const WORDS = [
  { text: 'Poet', color: 'var(--color-ember)', italic: true },
  { text: 'Builder', color: 'var(--color-bone)' },
  { text: 'Observer', color: 'var(--color-glacier)' },
];

// The cover's bottom edge: flat → hanging curve (like lifting a sheet of water) → gone.
const FLAT = 'M0 0 L100 0 L100 100 Q50 100 0 100 Z';
const CURVE = 'M0 0 L100 0 L100 22 Q50 58 0 22 Z';
const GONE = 'M0 0 L100 0 L100 0 Q50 0 0 0 Z';

function loadAssets(onProgress) {
  let done = 0;
  const total = ASSETS.length + 1;
  const tick = () => onProgress(++done / total);
  const imgs = ASSETS.map(
    (src) =>
      new Promise((res) => {
        const img = new Image();
        img.onload = img.onerror = () => {
          tick();
          res();
        };
        img.src = src;
      }),
  );
  const fonts = (document.fonts?.ready ?? Promise.resolve()).then(tick);
  return Promise.all([...imgs, fonts]);
}

export default function Preloader({ onDone }) {
  const root = useRef(null);
  const counter = useRef(null);
  const loaded = useRef(0);

  useGSAP(
    () => {
      const minTime = reducedMotion ? 0.3 : 2.6;
      const progress = { value: 0 };
      let finished = false;

      loadAssets((p) => (loaded.current = p)).then(() => (loaded.current = 1));
      const failSafe = setTimeout(() => (loaded.current = 1), 7000);

      // words breathe in, one after another, out of a soft blur
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('[data-pl-meta]', { opacity: 0, duration: 1.2, stagger: 0.1 })
        .from('[data-pl-word]', { opacity: 0, filter: 'blur(14px)', yPercent: 30, duration: 1.4, stagger: 0.35 }, 0.15)
        .from('[data-pl-arrow]', { opacity: 0, x: -8, duration: 0.8, stagger: 0.35 }, 0.6);

      const start = performance.now();
      const update = () => {
        const elapsed = Math.min(1, (performance.now() - start) / 1000 / minTime);
        const goal = Math.min(loaded.current, elapsed);
        progress.value += (goal - progress.value) * 0.08;
        if (counter.current) counter.current.textContent = `${Math.round(progress.value * 100)}`;
        gsap.set('[data-pl-bar]', { scaleX: progress.value });
        if (!finished && progress.value > 0.995) {
          finished = true;
          gsap.ticker.remove(update);
          exit();
        }
      };

      const exit = () => {
        if (counter.current) counter.current.textContent = '100';
        gsap
          .timeline()
          .to('[data-pl-content]', { opacity: 0, y: -30, filter: 'blur(8px)', duration: 0.8, ease: 'power2.in' })
          .to('[data-pl-path]', { attr: { d: CURVE }, duration: 0.7, ease: 'power2.in' }, '-=0.2')
          .add(() => onDone?.(), '-=0.1')
          .to('[data-pl-path]', { attr: { d: GONE }, duration: 0.8, ease: 'power3.out' })
          .set(root.current, { display: 'none' });
      };

      gsap.ticker.add(update);
      return () => {
        clearTimeout(failSafe);
        gsap.ticker.remove(update);
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="fixed inset-0 z-[100] text-bone" role="status" aria-label="Loading">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path data-pl-path d={FLAT} fill="var(--color-coal)" />
      </svg>

      <div data-pl-content className="relative flex h-full flex-col justify-between p-5 md:p-10">
        <div className="flex items-start justify-between">
          <span data-pl-meta className="eyebrow">
            Aryan Chaudhary
          </span>
          <span data-pl-meta className="eyebrow">
            Portfolio ©2026
          </span>
        </div>

        <div className="flex flex-col items-center gap-1 font-serif text-[clamp(3.2rem,15vw,4.5rem)] leading-[1.05] sm:flex-row sm:items-baseline sm:justify-center sm:gap-x-5 sm:text-[clamp(2.6rem,7vw,6.5rem)] sm:leading-none">
          {WORDS.map((w, i) => (
            <span key={w.text} className="flex items-baseline gap-x-5">
              <span data-pl-word className={w.italic ? 'italic' : ''} style={{ color: w.color }}>
                {w.text}
              </span>
              {i < WORDS.length - 1 && (
                <span data-pl-arrow className="hidden text-[0.5em] text-ash sm:inline">
                  →
                </span>
              )}
            </span>
          ))}
        </div>

        <div data-pl-meta className="flex items-end justify-between gap-6">
          <div className="w-36 md:w-64">
            <div className="eyebrow mb-3 whitespace-nowrap">Loading</div>
            <div className="h-px w-full bg-bone/15">
              <div data-pl-bar className="h-px origin-left scale-x-0 bg-ember" />
            </div>
          </div>
          <div className="eyebrow tabular-nums text-bone">
            <span ref={counter}>0</span>%
          </div>
        </div>
      </div>
    </div>
  );
}
