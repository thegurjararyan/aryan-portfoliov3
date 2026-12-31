import { useRef, useState } from 'react';
import { gsap, SplitText, useGSAP, scrollTo } from '../lib/motion';
import { site, socials, triad } from '../data/site';
import Magnetic from '../components/Magnetic';
import RollText from '../components/RollText';
import LocalTime from '../components/LocalTime';

export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const split = new SplitText('[data-contact-title]', { type: 'lines,words', linesClass: 'split-line' });
      gsap.from(split.words, {
        yPercent: 160,
        duration: 1.4,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-contact-title]', start: 'top 80%', once: true },
      });

      // closing wordmark: each word rises out of its mask as the footer scrolls in
      gsap.fromTo(
        '[data-mark-word]',
        { yPercent: 130 },
        {
          yPercent: 0,
          stagger: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: '[data-mark]', start: 'top bottom', end: 'bottom bottom', scrub: true },
        },
      );
      gsap.fromTo(
        '[data-mark-arrow]',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: '[data-mark]', start: 'top 95%', end: 'bottom bottom', scrub: true },
        },
      );
    },
    { scope: root },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer
      ref={root}
      id="contact"
      data-section="Contact"
      data-morph="0"
      className="relative overflow-hidden pt-20 md:pt-48"
    >
      <div className="shell relative">
        <div className="mb-8 flex items-center gap-4 md:mb-16">
          <span className="eyebrow text-ember">(06)</span>
          <span className="h-px flex-1 bg-bone/10" />
          <span className="eyebrow">Contact</span>
        </div>

        <h2 data-contact-title className="display max-w-[15ch] text-[clamp(2.8rem,9vw,10.5rem)] [text-wrap:balance]">
          Have an idea worth <span className="italic text-ember">building</span> — or observing?
        </h2>

        <div className="relative mt-10 md:mt-16">
          <p className="eyebrow flex items-center gap-3 pb-6 pr-40 md:pb-10 md:pr-72">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
            </span>
            Open to AI engineering &amp; evaluation roles
          </p>

          <div className="absolute bottom-0 right-0 z-10 translate-y-1/2">
            <Magnetic strength={0.45}>
              <a
                href={`mailto:${site.email}`}
                className="group relative grid h-32 w-32 place-items-center overflow-hidden rounded-full bg-ember text-void shadow-[0_20px_60px_-20px_rgba(229,71,12,0.6)] md:h-52 md:w-52"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-bone transition-transform duration-700 ease-out-expo group-hover:translate-y-0" />
                <span className="relative text-center font-serif text-2xl leading-none transition-colors duration-500 group-hover:text-void md:text-4xl">
                  Let&rsquo;s
                  <br />
                  <span className="italic">talk</span> ↗
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-bone/10 pt-20 md:grid-cols-12 md:gap-12 md:pt-10">
          <div className="col-span-2 md:col-span-5">
            <span className="eyebrow">Email</span>
            <button
              onClick={copy}
              className="group mt-3 block text-left font-serif text-[clamp(1.35rem,3vw,2.8rem)] leading-none"
              aria-label="Copy email address"
            >
              <RollText>{site.email}</RollText>
            </button>
            <span className={`eyebrow mt-3 block transition-colors ${copied ? 'text-ember' : ''}`}>
              {copied ? 'Copied to clipboard ✓' : 'Click to copy'}
            </span>
          </div>

          <div className="md:col-span-3">
            <span className="eyebrow">Elsewhere</span>
            <ul className="mt-3 flex flex-col gap-1.5">
              {[...socials, { name: 'Archives', href: site.archives }].map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 text-bone/80 hover:text-bone"
                  >
                    <RollText>{s.name}</RollText>
                    <span className="text-ember opacity-0 transition-opacity group-hover:opacity-100">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6 md:col-span-4 md:items-end md:pt-28 md:text-right">
            <div>
              <span className="eyebrow">Local time</span>
              <div className="mt-3 font-mono text-sm">
                <LocalTime />
              </div>
            </div>
            <div>
              <span className="eyebrow">Résumé</span>
              <a
                href={site.resume}
                target="_blank"
                rel="noreferrer"
                className="group mt-3 block font-mono text-sm uppercase tracking-[0.12em]"
              >
                <RollText>Download PDF ↓</RollText>
              </a>
            </div>
            <button
              onClick={() => scrollTo(0)}
              className="group eyebrow inline-flex items-center gap-2 hover:text-bone"
            >
              <RollText>Back to top</RollText> ↑
            </button>
          </div>
        </div>
      </div>

      <div data-mark className="mt-14 select-none pb-[3vw] md:mt-32" aria-hidden="true">
        <div className="flex items-baseline justify-center gap-[1.6vw] whitespace-nowrap font-serif text-[11.4vw] leading-[0.9] tracking-[-0.03em]">
          {triad.map((t, i) => (
            <span key={t.word} className="flex items-baseline gap-[1.6vw]">
              <span className="split-line inline-block">
                <span data-mark-word className={`inline-block ${i === 0 ? 'italic' : ''}`} style={{ color: t.color }}>
                  {t.word}
                </span>
              </span>
              {i < triad.length - 1 && (
                <span data-mark-arrow className="text-[0.45em] text-ash">
                  →
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-bone/10 py-6">
        <span className="eyebrow">© 2026 Aryan Chaudhary</span>
        <span className="eyebrow hidden md:block">Made with care in Gurugram</span>
        <span className="eyebrow">Built with React, Three.js &amp; GSAP</span>
      </div>
    </footer>
  );
}
