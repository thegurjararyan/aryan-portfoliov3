import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/motion';
import { site, socials } from '../data/site';
import RollText from './RollText';
import LocalTime from './LocalTime';

export default function Menu({ open, onClose, onNavigate, links }) {
  const root = useRef(null);
  const tl = useRef(null);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      gsap.set(root.current, { clipPath: 'circle(0% at calc(100% - 52px) 44px)', visibility: 'hidden' });
      tl.current = gsap
        .timeline({ paused: true })
        .set(root.current, { visibility: 'visible' })
        .to(root.current, { clipPath: 'circle(150% at calc(100% - 52px) 44px)', duration: 1.1, ease: 'expo.inOut' })
        .from(q('[data-link]'), { yPercent: 160, rotate: 4, duration: 1, stagger: 0.06, ease: 'expo.out' }, '-=0.55')
        .from(q('[data-meta]'), { y: 20, opacity: 0, duration: 0.8, stagger: 0.05, ease: 'expo.out' }, '<0.15')
        .from(q('[data-preview]'), { clipPath: 'inset(100% 0 0 0)', duration: 1, ease: 'expo.inOut' }, '<');
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (open) tl.current.timeScale(1).play();
    else tl.current.timeScale(1.6).reverse();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-40 overflow-hidden bg-coal text-bone"
      aria-hidden={!open}
      inert={!open ? true : undefined}
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07]" />
      <div className="shell relative grid h-full grid-cols-1 gap-10 pb-8 pt-28 lg:grid-cols-12">
        <nav className="flex flex-col justify-center lg:col-span-7" onMouseLeave={() => setHover(0)}>
          <ul className="group/list">
            {links.map((link, i) => (
              <li key={link.label} className="split-line">
                <a
                  data-link
                  href={link.href}
                  onClick={(e) => onNavigate(e, link.href)}
                  onMouseEnter={() => setHover(i)}
                  className="group flex items-baseline gap-4 py-1 transition-opacity duration-500 group-hover/list:opacity-30 hover:!opacity-100 md:gap-8"
                >
                  <span className="w-8 font-mono text-xs text-ash">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-serif text-[clamp(2.8rem,8.5vw,7.5rem)] leading-[0.95] tracking-tight transition-transform duration-700 ease-out-expo group-hover:translate-x-4 group-hover:italic group-hover:text-ember">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden flex-col justify-center lg:col-span-4 lg:col-start-9 lg:flex">
          <div data-preview className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-smoke">
            {links.map((link, i) => (
              <img
                key={link.image}
                src={link.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out-expo"
                style={{ opacity: hover === i ? 1 : 0, transform: `scale(${hover === i ? 1 : 1.15})` }}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-ink/80 to-transparent p-5 text-snow font-mono text-[11px] uppercase tracking-[0.16em]">
              <span>{links[hover].label}</span>
              <span className="text-ember">
                {String(hover + 1).padStart(2, '0')} / {String(links.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-bone/10 pt-6 lg:col-span-12">
          <div data-meta className="flex flex-col gap-1">
            <span className="eyebrow">Write to me</span>
            <a href={`mailto:${site.email}`} className="group font-serif text-2xl md:text-3xl">
              <RollText>{site.email}</RollText>
            </a>
          </div>
          <ul data-meta className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" className="group text-bone/70 hover:text-bone">
                  <RollText>{s.name}</RollText>
                </a>
              </li>
            ))}
          </ul>
          <div data-meta className="eyebrow">
            {site.location} · <LocalTime />
          </div>
        </div>
      </div>
    </div>
  );
}
