import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/motion';
import { assetUrl } from '../lib/assetUrl';

const stats = [
  { value: 5000, suffix: '+', label: 'Concurrent users served', format: (v) => Math.round(v).toLocaleString('en-US') },
  { value: 4.1, suffix: 'M', label: 'Records engineered', format: (v) => v.toFixed(1) },
  { value: 99.8, suffix: '%', label: 'Model accuracy, published', format: (v) => v.toFixed(1) },
  { value: 90, suffix: '%', label: 'Admin time automated away', format: (v) => Math.round(v) },
];

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      const split = new SplitText('[data-manifesto]', { type: 'words' });
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-manifesto]', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      );

      gsap.fromTo(
        '[data-portrait]',
        { clipPath: 'inset(18% 14% 18% 14% round 220px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          ease: 'none',
          scrollTrigger: { trigger: '[data-portrait]', start: 'top 95%', end: 'top 25%', scrub: true },
        },
      );
      gsap.fromTo(
        '[data-portrait] img',
        { scale: 1.35, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: '[data-portrait]', start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );

      gsap.utils.toArray('[data-stat]').forEach((el, i) => {
        const num = el.querySelector('[data-num]');
        const s = stats[i];
        const obj = { v: 0 };
        gsap.to(obj, {
          v: s.value,
          duration: 2.2,
          ease: 'expo.out',
          onUpdate: () => (num.textContent = s.format(obj.v)),
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
        gsap.from(el, {
          y: 60,
          opacity: 0,
          duration: 1.2,
          delay: i * 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" data-section="About" data-morph="0" className="relative py-20 md:py-48">
      <div className="shell">
        <div className="mb-8 flex items-center gap-4 md:mb-24">
          <span className="eyebrow text-ember">(01)</span>
          <span className="h-px flex-1 bg-bone/10" />
          <span className="eyebrow">About — the long version, briefly</span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <figure
                data-portrait
                className="relative aspect-[5/4] w-full overflow-hidden rounded-[22px] bg-smoke sm:aspect-[4/5] md:rounded-[28px] lg:aspect-[3/4]"
              >
                <img
                  src={assetUrl('hero-portrait.jpg')}
                  alt="Aryan Chaudhary, seated, looking toward the light"
                  className="h-full w-full object-cover object-[50%_66%] lg:object-[50%_75%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-5 bottom-5 flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-snow/85">
                  <span>Gurugram</span>
                  <span>28.45° N, 77.02° E</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="lg:col-span-8 lg:pl-10">
            <p
              data-manifesto
              data-cursor="text"
              className="font-serif text-[clamp(1.6rem,4.4vw,4.6rem)] leading-[1.04] tracking-[-0.015em]"
            >
              I build production systems that thousands of people lean on — and then I sit with them, quietly, and study
              the intelligence inside. By day I trace failures to their root cause at Accenture. By night I teach
              machines to read my library, and write poems the machines can't.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 text-[14px] text-bone/65 md:mt-14 md:grid-cols-2 md:gap-8 md:text-base">
              <p className="leading-relaxed">
                Software engineer with hands-on Python, REST and cloud experience — Flask APIs in Docker on AWS, a
                festival platform with zero downtime, and LLM automations that quietly save hours every week.
              </p>
              <p className="leading-relaxed">
                Springer-published researcher. Claude Certified Associate &amp; Developer. Reading Naval, Harari, Osho.
                Writing when it comes, in Hindi and in English.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 border-t border-bone/10 pt-8 md:mt-24 md:gap-x-6 md:gap-y-14 md:pt-12">
              {stats.map((s) => (
                <div data-stat key={s.label} className="flex flex-col gap-3">
                  <div className="font-serif text-[clamp(2.4rem,8vw,8rem)] leading-none tracking-tight">
                    <span data-num>0</span>
                    <span className="text-ember">{s.suffix}</span>
                  </div>
                  <span className="eyebrow">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
