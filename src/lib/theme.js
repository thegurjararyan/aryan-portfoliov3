const KEY = 'ac-theme';

export const palettes = {
  dark: {
    bg: '#0b0a09',
    a: '#ff5a1f',
    b: '#ffb547',
    c: '#8fd3c8',
    d: '#ff8a5b',
  },
  light: {
    bg: '#f3eee4',
    a: '#e5470c',
    b: '#b87309',
    c: '#2c8a7e',
    d: '#c2410c',
  },
};

export const getTheme = () => document.documentElement.dataset.theme || 'dark';

export function setTheme(next, origin) {
  const apply = () => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', palettes[next].bg);
    localStorage.setItem(KEY, next);
    window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
  };

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce) return apply();

  const x = origin?.x ?? window.innerWidth - 60;
  const y = origin?.y ?? 40;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const t = document.startViewTransition(apply);
  t.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 900, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
}
