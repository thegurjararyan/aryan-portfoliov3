import { useRef } from 'react';
import { useSwipe, SwipeControls } from '../components/Swipe';
import { gsap, useGSAP } from '../lib/motion';
import { projects } from '../data/projects';
import RollText from '../components/RollText';

function ProjectCard({ project, total }) {
  return (
    <article
      data-card
      data-swipe-item
      className="group/card relative flex w-[84vw] max-w-[520px] shrink-0 flex-col gap-4 md:gap-6 lg:w-[min(56vw,980px,calc((100svh-430px)*1.5))] lg:max-w-none"
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ash md:text-[11px]">
        <span>
          <span style={{ color: project.tone }}>{project.number}</span> / {String(total).padStart(2, '0')}
        </span>
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>

      <a
        href={project.cta.href}
        target="_blank"
        rel="noreferrer"
        data-cursor="view"
        data-cursor-label={project.cta.label.split(' ')[0]}
        className="relative block aspect-[16/10] overflow-hidden rounded-[18px] bg-smoke md:rounded-[22px]"
      >
        <img
          data-parallax
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full max-w-none lg:w-[118%] object-cover transition-[filter,transform] duration-700 ease-out-expo group-hover/card:scale-[1.04] lg:-left-[9%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/0 to-ink/0" />
        <div className="absolute bottom-3 left-4 right-3 flex items-end justify-between gap-3 md:bottom-5 md:left-5 md:right-5 md:gap-4">
          <div>
            <div className="font-serif text-[clamp(2.1rem,5vw,5rem)] leading-none" style={{ color: project.tone }}>
              {project.stat.value}
            </div>
            <div className="eyebrow mt-1 text-[10px] text-snow/85 md:mt-2 md:text-[11px]">{project.stat.caption}</div>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-bone md:h-12 md:w-12 text-void transition-transform duration-500 ease-out-expo group-hover/card:rotate-45">
            ↗
          </span>
        </div>
      </a>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-12 md:gap-4">
        <h3 className="font-serif text-[clamp(1.75rem,3.4vw,3.4rem)] leading-[0.95] tracking-tight md:col-span-6">
          {project.title}
        </h3>
        <div className="md:col-span-6">
          <p className="font-serif text-[1.05rem] italic leading-snug text-bone/90 md:text-xl">{project.problem}</p>
          <p className="mt-3 hidden text-[14px] leading-relaxed text-bone/55 md:block lg:line-clamp-3">
            {project.description}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-1.5 md:mt-4 md:gap-2">
            {project.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
            <a
              href={project.cta.href}
              target="_blank"
              rel="noreferrer"
              className="group ml-auto font-mono text-[11px] uppercase tracking-[0.14em] text-bone"
            >
              <RollText>{project.cta.label} →</RollText>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const root = useRef(null);
  const pin = useRef(null);
  const track = useRef(null);
  const swipe = useRef(null);
  const [active, go] = useSwipe(swipe);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;
        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set('[data-work-bar]', { scaleX: self.progress });
              const i = Math.min(projects.length, Math.max(1, Math.round(self.progress * (projects.length - 1)) + 1));
              const el = root.current.querySelector('[data-work-count]');
              if (el) el.textContent = String(i).padStart(2, '0');
            },
          },
        });

        gsap.utils.toArray('[data-card]').forEach((card) => {
          const img = card.querySelector('[data-parallax]');
          gsap.fromTo(
            img,
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          );
          gsap.fromTo(
            card,
            { rotate: 2.5, y: 40 },
            {
              rotate: 0,
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: 'left right',
                end: 'center center',
                scrub: true,
              },
            },
          );
        });

        gsap.fromTo(
          '[data-work-title]',
          { xPercent: 0 },
          {
            xPercent: -30,
            ease: 'none',
            scrollTrigger: {
              trigger: pin.current,
              containerAnimation: tween,
              start: 'left left',
              end: 'right left',
              scrub: true,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" data-section="Work" data-morph="3" className="relative">
      <div ref={pin} className="relative lg:h-[100svh] lg:overflow-hidden">
        <div
          ref={track}
          className="flex h-full flex-col gap-8 py-20 md:gap-12 md:py-28 lg:w-max lg:flex-row lg:items-center lg:gap-[8vw] lg:px-14 lg:py-0"
        >
          <div className="flex shrink-0 flex-col justify-between gap-5 px-5 md:gap-10 md:px-10 lg:h-[72vh] lg:w-[38vw] lg:px-0">
            <div className="flex items-center gap-4">
              <span className="eyebrow text-ember">(03)</span>
              <span className="eyebrow">Selected work, 2023 — 2026</span>
            </div>
            <h2 data-work-title className="display text-[clamp(3.2rem,11vw,12rem)]">
              Things
              <br />
              <span className="italic text-ember">I&rsquo;ve</span> built.
            </h2>
            <p className="max-w-sm text-[14px] leading-relaxed text-bone/60 md:text-[15px]">
              Six projects, each one an answer to a question I couldn&rsquo;t stop asking. Production systems, AI tools
              and one peer-reviewed paper.
            </p>
          </div>

          <div ref={swipe} className="swipe-track lg:contents">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} total={projects.length} />
            ))}
          </div>

          <SwipeControls
            className="px-5 md:px-10 lg:hidden"
            count={projects.length}
            active={active}
            go={go}
            colors={projects.map((p) => p.tone)}
            label="Projects"
          />

          <div className="hidden shrink-0 lg:block lg:w-[10vw]" />
        </div>

        <div className="pointer-events-none absolute inset-x-14 bottom-8 hidden items-center gap-6 lg:flex">
          <span className="eyebrow tabular-nums text-bone">
            <span data-work-count>01</span> / {String(projects.length).padStart(2, '0')}
          </span>
          <span className="h-px flex-1 bg-bone/10">
            <span data-work-bar className="block h-px origin-left scale-x-0 bg-ember" />
          </span>
          <span className="eyebrow">Keep scrolling →</span>
        </div>
      </div>
    </section>
  );
}
