import { useCallback, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, world, scrollTo } from '../lib/motion';
import { triad } from '../data/site';
import PoetVisual from './triad/PoetVisual';
import BuilderVisual from './triad/BuilderVisual';
import ObserverVisual from './triad/ObserverVisual';
import { useSwipe, SwipeControls } from '../components/Swipe';

const VISUALS = [PoetVisual, BuilderVisual, ObserverVisual];

export default function Triad() {
  const root = useRef(null);
  const stack = useRef(null);
  const stRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const track = useRef(null);
  const onSwipe = useCallback((i) => {
    if (window.innerWidth < 1024) world.morphTarget = i;
  }, []);
  const [swiped, go] = useSwipe(track, onSwipe);

  const jump = (i) => {
    const st = stRef.current;
    if (!st) return;
    scrollTo(st.start + ((st.end - st.start) * i) / (triad.length - 1));
  };

  useGSAP(
    () => {
      gsap.from('[data-triad-title] > span > span', {
        yPercent: 160,
        duration: 1.3,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-triad-title]', start: 'top 80%', once: true },
      });

      const cards = gsap.utils.toArray('[data-triad-card]');
      const inners = cards.map((c) => c.querySelector('[data-card-inner]'));
      const shades = cards.map((c) => c.querySelector('[data-card-shade]'));
      const last = cards.length - 1;
      const mm = gsap.matchMedia();

      // Desktop: the stack pins and each scroll step deals the next card on top,
      // snapping so a card never stops half-way.
      mm.add('(min-width: 1024px)', () => {
        gsap.set(cards.slice(1), { yPercent: 115, rotate: 2.5 });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 },
          scrollTrigger: {
            trigger: stack.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * last * 0.9}`,
            pin: true,
            scrub: 0.8,
            snap: { snapTo: 'labelsDirectional', duration: { min: 0.35, max: 0.8 }, delay: 0.08, ease: 'power2.inOut' },
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress * last;
              world.morphTarget = p;
              const next = Math.round(p);
              if (next !== activeRef.current) {
                activeRef.current = next;
                setActive(next);
              }
            },
          },
        });
        stRef.current = tl.scrollTrigger;

        tl.addLabel('card-0');
        for (let i = 1; i <= last; i++) {
          const at = `card-${i - 1}`;
          tl.to(cards[i], { yPercent: 0, rotate: 0 }, at);
          for (let j = 0; j < i; j++) {
            const depth = i - j;
            tl.to(inners[j], { scale: 1 - depth * 0.05, y: -depth * 26 }, at);
            tl.to(shades[j], { opacity: Math.min(0.75, 0.45 + depth * 0.15) }, at);
          }
          tl.addLabel(`card-${i}`);
        }
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="triad" data-section="Triad" className="relative pb-20 pt-20 md:pt-44 lg:pb-0">
      <div className="shell">
        <div className="mb-8 flex items-center gap-4 md:mb-14">
          <span className="eyebrow text-ember">(02)</span>
          <span className="h-px flex-1 bg-bone/10" />
          <span className="eyebrow">The triad</span>
        </div>

        <div className="mb-8 grid grid-cols-1 items-end gap-5 md:mb-16 md:gap-8 lg:grid-cols-12">
          <h2 data-triad-title className="display text-[clamp(2.9rem,8.5vw,9.5rem)] lg:col-span-8">
            <span className="split-line block">
              <span className="block">Three ways of</span>
            </span>
            <span className="split-line block">
              <span className="block">
                paying <span className="italic text-ember">attention.</span>
              </span>
            </span>
          </h2>
          <p className="max-w-sm text-[14px] leading-relaxed text-bone/60 md:text-[15px] lg:col-span-4 lg:justify-self-end">
            Writing, building and watching closely aren&rsquo;t three careers — they&rsquo;re one habit pointed in
            different directions.
          </p>
        </div>
      </div>

      <div ref={stack} className="relative lg:h-[100svh]">
        <div ref={track} className="swipe-track relative lg:mx-auto lg:block lg:h-full lg:max-w-[1600px] lg:px-14">
          {triad.map((t, i) => {
            const Visual = VISUALS[i];
            return (
              <article
                data-triad-card
                key={t.word}
                data-swipe-item
                className="relative w-[86vw] max-w-[560px] will-change-transform lg:absolute lg:inset-x-14 lg:bottom-[6vh] lg:top-[14vh] lg:w-auto lg:max-w-none"
                style={{ zIndex: i + 1 }}
              >
                <div
                  data-card-inner
                  className="relative flex h-full origin-top flex-col overflow-hidden lg:grid rounded-[24px] md:rounded-[32px] border border-bone/10 bg-coal will-change-transform lg:grid-cols-12"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-1/4 -top-1/3 h-[80%] w-[70%] rounded-full opacity-[0.16] blur-3xl"
                    style={{ background: t.color }}
                  />

                  <div className="relative flex flex-col justify-between gap-4 p-4 md:gap-10 md:p-12 lg:col-span-5">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow">
                        <span style={{ color: t.color }}>{t.index}</span> / 03
                      </span>
                      <span className="hidden gap-1.5 md:flex">
                        {triad.map((_, j) => (
                          <span
                            key={j}
                            className="h-1.5 rounded-full transition-all"
                            style={{
                              width: j === i ? 22 : 6,
                              background: j === i ? t.color : 'color-mix(in oklab, var(--color-bone) 20%, transparent)',
                            }}
                          />
                        ))}
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`font-serif text-[clamp(2.6rem,9vw,9rem)] leading-[0.9] tracking-[-0.03em] ${
                          i === 0 ? 'italic' : ''
                        }`}
                      >
                        {t.word}
                        <span style={{ color: t.color }}>.</span>
                      </h3>
                      <p className="mt-2 font-serif text-[clamp(1.15rem,2vw,2rem)] italic leading-tight md:mt-6">
                        {t.line}
                      </p>
                      <p className="mt-4 hidden max-w-md text-[15px] leading-relaxed text-bone/60 md:block">{t.body}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {t.tags.map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative flex-1 border-t border-bone/10 bg-smoke/40 lg:col-span-7 lg:border-l lg:border-t-0">
                    <Visual
                      focused={(typeof window !== 'undefined' && window.innerWidth < 1024 ? swiped : active) === i}
                    />
                  </div>

                  <div
                    data-card-shade
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-void opacity-0"
                  />
                </div>
              </article>
            );
          })}

          <ol
            className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
            aria-label="Triad cards"
          >
            {triad.map((t, i) => (
              <li key={t.word}>
                <button
                  onClick={() => jump(i)}
                  aria-label={`Show ${t.word}`}
                  aria-current={active === i}
                  className="group flex items-center gap-2"
                >
                  <span
                    className="h-2 rounded-full transition-all duration-500 ease-out-expo"
                    style={{
                      width: active === i ? 28 : 8,
                      background: active === i ? t.color : 'color-mix(in oklab, var(--color-bone) 25%, transparent)',
                    }}
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="shell mt-5 lg:hidden">
          <SwipeControls
            count={triad.length}
            active={swiped}
            go={go}
            colors={triad.map((t) => t.color)}
            label="Triad cards"
          />
        </div>
      </div>
    </section>
  );
}
