import { useEffect, useState } from 'react';
import { getTheme, setTheme } from '../lib/theme';

export default function ThemeToggle({ className = '' }) {
  const [theme, set] = useState('dark');

  useEffect(() => {
    set(getTheme());
    const on = (e) => set(e.detail);
    window.addEventListener('themechange', on);
    return () => window.removeEventListener('themechange', on);
  }, []);

  const dark = theme === 'dark';

  const toggle = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTheme(dark ? 'light' : 'dark', { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
      title={`Switch to ${dark ? 'light' : 'dark'} theme`}
      className={`group relative grid h-11 w-11 place-items-center rounded-full border border-current/25 transition-colors duration-500 hover:border-ember md:h-12 md:w-12 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible" aria-hidden="true">
        <mask id="moon-mask">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <circle
            cx={dark ? 17 : 30}
            cy={dark ? 7 : -6}
            r="7"
            fill="black"
            style={{ transition: 'all 700ms cubic-bezier(0.16,1,0.3,1)' }}
          />
        </mask>
        <circle
          cx="12"
          cy="12"
          r={dark ? 8 : 4.5}
          fill="currentColor"
          mask="url(#moon-mask)"
          style={{ transition: 'r 700ms cubic-bezier(0.16,1,0.3,1)' }}
        />
        <g
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          style={{
            transformOrigin: '12px 12px',
            transform: `rotate(${dark ? -90 : 0}deg) scale(${dark ? 0 : 1})`,
            transition: 'transform 700ms cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <line
                key={i}
                x1={12 + Math.cos(a) * 7.5}
                y1={12 + Math.sin(a) * 7.5}
                x2={12 + Math.cos(a) * 10}
                y2={12 + Math.sin(a) * 10}
              />
            );
          })}
        </g>
      </svg>
    </button>
  );
}
