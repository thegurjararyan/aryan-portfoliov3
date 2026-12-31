import { useEffect, useRef, useState } from 'react';
import { gsap, finePointer } from '../lib/motion';

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  const [text, setText] = useState('');

  useEffect(() => {
    if (!finePointer) return;
    document.documentElement.classList.add('has-cursor');

    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3' });

    gsap.set(label.current, { scale: 0.6 });
    let state = 'default';
    let visible = false;

    const setState = (next, labelText = '') => {
      if (next === state && labelText === label.current.dataset.text) return;
      state = next;
      label.current.dataset.text = labelText;
      setText(labelText);
      const r = ring.current;
      r.style.mixBlendMode = next === 'view' ? 'normal' : 'difference';
      if (next === 'view') {
        gsap.to(r, {
          width: 104,
          height: 104,
          backgroundColor: 'var(--color-ember)',
          borderColor: 'rgba(255,90,31,0)',
          duration: 0.5,
          ease: 'expo.out',
        });
        gsap.to(dot.current, { scale: 0, duration: 0.3 });
        gsap.to(label.current, { opacity: 1, scale: 1, duration: 0.4, ease: 'expo.out' });
      } else if (next === 'link') {
        gsap.to(r, {
          width: 64,
          height: 64,
          backgroundColor: 'rgba(237,230,216,0.08)',
          borderColor: 'rgba(237,230,216,0.6)',
          duration: 0.45,
          ease: 'expo.out',
        });
        gsap.to(dot.current, { scale: 0.4, duration: 0.3 });
        gsap.to(label.current, { opacity: 0, scale: 0.6, duration: 0.2 });
      } else if (next === 'text') {
        gsap.to(r, {
          width: 6,
          height: 52,
          backgroundColor: 'rgba(237,230,216,0.9)',
          borderColor: 'rgba(237,230,216,0)',
          duration: 0.4,
          ease: 'expo.out',
        });
        gsap.to(dot.current, { scale: 0, duration: 0.2 });
        gsap.to(label.current, { opacity: 0, scale: 0.6, duration: 0.2 });
      } else {
        gsap.to(r, {
          width: 36,
          height: 36,
          backgroundColor: 'rgba(237,230,216,0)',
          borderColor: 'rgba(237,230,216,0.35)',
          duration: 0.5,
          ease: 'expo.out',
        });
        gsap.to(dot.current, { scale: 1, duration: 0.3 });
        gsap.to(label.current, { opacity: 0, scale: 0.6, duration: 0.2 });
      }
    };

    const onMove = (e) => {
      if (!visible) {
        visible = true;
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY });
        gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const onOver = (e) => {
      const el = e.target.closest('[data-cursor], a, button');
      if (!el) return setState('default');
      const kind = el.dataset.cursor;
      if (kind === 'view') return setState('view', el.dataset.cursorLabel || 'View');
      if (kind === 'text') return setState('text');
      if (kind === 'none') return setState('default');
      setState('link');
    };

    const onLeave = () => {
      visible = false;
      gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 });
    };
    const onDown = () => gsap.to(ring.current, { scale: 0.82, duration: 0.2 });
    const onUp = () => gsap.to(ring.current, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.4)' });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!finePointer) return null;

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border opacity-0"
        style={{ borderColor: 'rgba(237,230,216,0.35)', willChange: 'transform' }}
      >
        <span ref={label} className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink opacity-0">
          {text}
        </span>
      </div>
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[121] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-snow opacity-0 mix-blend-difference"
      />
    </>
  );
}
