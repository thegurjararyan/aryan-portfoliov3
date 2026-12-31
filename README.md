# Aryan Chaudhary — Portfolio v2

`POET → BUILDER → OBSERVER`

An immersive single-page portfolio with a WebGL water surface, scroll-linked sections, dark/light themes, a custom cursor and a liquid preloader.

## Stack

- **Vite 8** + **React 19**
- **Tailwind CSS 4** (CSS-first `@theme` tokens in `src/index.css`)
- **Three.js** via **@react-three/fiber** — GPU water-ripple simulation + ink background
- **GSAP 3** (ScrollTrigger, SplitText, `@gsap/react`) + **Lenis** smooth scroll
- Fonts: Instrument Serif · Geist · Geist Mono

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build && npm run preview
```

## Deploy

Push to `main` to deploy the site to GitHub Pages through the workflow in `.github/workflows/deploy.yml`.

## Structure

```
src/
  App.jsx                 composition, Lenis start, section → background tint
  lib/motion.js           GSAP/Lenis setup + shared state for WebGL
  lib/theme.js            dark/light palettes, view-transition theme switch
  three/Scene.jsx         ripple simulation (ping-pong render targets) + surface
  three/background.js     GLSL: wave equation, ink fbm, refraction & lighting
  components/             Preloader, Cursor, Nav, Menu, ThemeToggle, Magnetic…
  sections/               Hero, About, Triad (+ triad/ visuals), Work, Practice,
                          MindGarden, Contact
  data/                   site.js (copy, socials, experience, skills),
                          projects.js, credentials.js, essays.js
```

## Editing

- **Copy & links:** `src/data/*.js`
- **Colours:** `src/index.css` (`@theme` = dark, `html[data-theme='light']` = light) and `src/lib/theme.js` (WebGL palette)
- **Ripple feel:** `SIM_SCALE`, `STEPS`, force in `src/three/Scene.jsx`; damping/refraction in `src/three/background.js`
- **Résumé:** `public/assets/resume.pdf`

## Notes

- Theme follows the OS on first visit, then remembers the user's choice.
- Respects `prefers-reduced-motion` (no smooth scroll, no ripples, short preloader).
- The custom cursor only appears on fine pointers; touch devices get native behaviour (tap still makes a ripple).
