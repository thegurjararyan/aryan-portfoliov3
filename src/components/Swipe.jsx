import { useCallback, useEffect, useState } from 'react';

/** Tracks which snapped child of a horizontal scroller is in view. */
export function useSwipe(ref, onChange) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const items = [...el.children].filter((c) => c.dataset.swipeItem !== undefined);
        if (!items.length) return;
        const center = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let dist = Infinity;
        items.forEach((item, i) => {
          const d = Math.abs(item.offsetLeft + item.offsetWidth / 2 - center);
          if (d < dist) {
            dist = d;
            best = i;
          }
        });
        setActive((prev) => (prev === best ? prev : best));
      });
    };
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [ref]);

  useEffect(() => {
    onChange?.(active);
  }, [active, onChange]);

  const go = useCallback(
    (i) => {
      const el = ref.current;
      const items = [...el.children].filter((c) => c.dataset.swipeItem !== undefined);
      const item = items[Math.max(0, Math.min(items.length - 1, i))];
      if (!item) return;
      el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2, behavior: 'smooth' });
    },
    [ref],
  );

  return [active, go];
}

/** Dots + prev/next controls for a swipe carousel. */
export function SwipeControls({ count, active, go, colors = [], label = 'Swipe', className = '' }) {
  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div className="flex items-center gap-1.5" role="tablist" aria-label={label}>
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={active === i}
            aria-label={`Go to item ${i + 1}`}
            onClick={() => go(i)}
            className="grid h-6 place-items-center"
          >
            <span
              className="block h-1.5 rounded-full transition-all duration-500 ease-out-expo"
              style={{
                width: active === i ? 22 : 6,
                background:
                  active === i
                    ? colors[i] || 'var(--color-ember)'
                    : 'color-mix(in oklab, var(--color-bone) 25%, transparent)',
              }}
            />
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span className="eyebrow tabular-nums">
          {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <button
          onClick={() => go(active - 1)}
          disabled={active === 0}
          aria-label="Previous"
          className="grid h-10 w-10 place-items-center rounded-full border border-bone/20 transition-opacity disabled:opacity-30"
        >
          ←
        </button>
        <button
          onClick={() => go(active + 1)}
          disabled={active === count - 1}
          aria-label="Next"
          className="grid h-10 w-10 place-items-center rounded-full border border-bone/20 transition-opacity disabled:opacity-30"
        >
          →
        </button>
      </div>
    </div>
  );
}
