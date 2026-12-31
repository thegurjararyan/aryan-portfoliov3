import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { quadVertex, simFragment, bgFragment } from './background';
import { world, reducedMotion } from '../lib/motion';
import { palettes, getTheme } from '../lib/theme';

const hex = (h) => {
  const n = parseInt(h.slice(1), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};
const damp = THREE.MathUtils.damp;
const ease = (v, t, dt, k = 4) => v.lerp(t, 1 - Math.exp(-k * dt));

/** Colour targets; uniforms ease toward them when the theme changes. */
const target = {
  light: 0,
  bg: new THREE.Vector3(),
  a: new THREE.Vector3(),
  b: new THREE.Vector3(),
  c: new THREE.Vector3(),
};
function loadPalette(theme) {
  const p = palettes[theme] || palettes.dark;
  target.light = theme === 'light' ? 1 : 0;
  target.bg.copy(hex(p.bg));
  target.a.copy(hex(p.a));
  target.b.copy(hex(p.b));
  target.c.copy(hex(p.c));
}
loadPalette(typeof document !== 'undefined' ? getTheme() : 'dark');

/** Cursor input for the ripple, in 0..1 uv space. */
const pointer = { x: -1, y: -1, px: -1, py: -1, moved: false, splash: 0 };

const SIM_SCALE = 0.25;
const STEPS = 2;

function WaterSurface() {
  const { gl, size, camera, scene } = useThree();

  const quad = useMemo(() => new THREE.PlaneGeometry(2, 2), []);

  const targets = useMemo(() => {
    const opts = {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    };
    return [new THREE.WebGLRenderTarget(1, 1, opts), new THREE.WebGLRenderTarget(1, 1, opts)];
  }, []);

  const sim = useMemo(() => {
    const material = new THREE.ShaderMaterial({
      vertexShader: quadVertex,
      fragmentShader: simFragment,
      uniforms: {
        uState: { value: null },
        uTexel: { value: new THREE.Vector2() },
        uRes: { value: new THREE.Vector2() },
        uMouse: { value: new THREE.Vector2(-1, -1) },
        uPrevMouse: { value: new THREE.Vector2(-1, -1) },
        uForce: { value: 0 },
        uRadius: { value: 7 },
        uDamping: { value: 0.984 },
      },
      depthTest: false,
      depthWrite: false,
    });
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(quad, material));
    return { scene: s, material, camera: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1) };
  }, [quad]);

  const bg = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: quadVertex,
        fragmentShader: bgFragment,
        uniforms: {
          uRipple: { value: null },
          uRippleTexel: { value: new THREE.Vector2() },
          uTime: { value: 0 },
          uMorph: { value: 0 },
          uScroll: { value: 0 },
          uStrength: { value: 0.2 },
          uLines: { value: 0.06 },
          uLight: { value: target.light },
          uRes: { value: new THREE.Vector2(1, 1) },
          uBg: { value: target.bg.clone() },
          uA: { value: target.a.clone() },
          uB: { value: target.b.clone() },
          uC: { value: target.c.clone() },
        },
        depthTest: false,
        depthWrite: false,
      }),
    [],
  );

  const read = useRef(0);

  useEffect(() => {
    const dpr = gl.getPixelRatio();
    const w = Math.max(2, Math.round(size.width * dpr * SIM_SCALE));
    const h = Math.max(2, Math.round(size.height * dpr * SIM_SCALE));
    targets.forEach((t) => {
      t.setSize(w, h);
      gl.setRenderTarget(t);
      gl.setClearColor(0x000000, 1);
      gl.clear();
    });
    gl.setRenderTarget(null);
    sim.material.uniforms.uTexel.value.set(1 / w, 1 / h);
    sim.material.uniforms.uRes.value.set(w, h);
    sim.material.uniforms.uRadius.value = Math.max(4, w * 0.012);
    bg.uniforms.uRippleTexel.value.set(1 / w, 1 / h);
  }, [gl, size, targets, sim, bg]);

  useEffect(
    () => () => {
      targets.forEach((t) => t.dispose());
      sim.material.dispose();
      bg.dispose();
      quad.dispose();
    },
    [targets, sim, bg, quad],
  );

  // take over rendering: simulate the water, then draw the surface
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const su = sim.material.uniforms;

    // force from cursor speed (in sim pixels), plus an extra burst on click
    const dx = (pointer.x - pointer.px) * su.uRes.value.x;
    const dy = (pointer.y - pointer.py) * su.uRes.value.y;
    const speed = Math.hypot(dx, dy);
    const force = (pointer.moved ? Math.min(speed * 0.035, 0.5) : 0) + pointer.splash;

    for (let i = 0; i < STEPS; i++) {
      su.uState.value = targets[read.current].texture;
      su.uForce.value = i === 0 && !reducedMotion ? force : 0;
      su.uMouse.value.set(pointer.x, pointer.y);
      su.uPrevMouse.value.set(pointer.px, pointer.py);
      gl.setRenderTarget(targets[1 - read.current]);
      gl.render(sim.scene, sim.camera);
      read.current = 1 - read.current;
    }
    gl.setRenderTarget(null);
    pointer.px = pointer.x;
    pointer.py = pointer.y;
    pointer.moved = false;
    pointer.splash = 0;

    world.morph = damp(world.morph, world.morphTarget, 2.6, dt);

    const u = bg.uniforms;
    u.uRipple.value = targets[read.current].texture;
    u.uTime.value += dt;
    u.uMorph.value = world.morph;
    u.uScroll.value = damp(u.uScroll.value, window.scrollY, 6, dt);
    u.uRes.value.set(size.width, size.height);
    u.uLight.value = damp(u.uLight.value, target.light, 4, dt);
    u.uStrength.value = damp(u.uStrength.value, target.light ? 0.14 : 0.2, 4, dt);
    u.uLines.value = damp(u.uLines.value, target.light ? 0.07 : 0.06, 4, dt);
    ease(u.uBg.value, target.bg, dt);
    ease(u.uA.value, target.a, dt);
    ease(u.uB.value, target.b, dt);
    ease(u.uC.value, target.c, dt);

    gl.render(scene, camera);
  }, 1);

  return <mesh geometry={quad} material={bg} frustumCulled={false} />;
}

export default function Scene() {
  useEffect(() => {
    const onTheme = (e) => loadPalette(e.detail);
    const onMove = (e) => {
      const x = e.clientX / window.innerWidth;
      const y = 1 - e.clientY / window.innerHeight;
      if (pointer.px < 0) {
        pointer.px = x;
        pointer.py = y;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.moved = true;
    };
    const onDown = (e) => {
      onMove(e);
      pointer.px = pointer.x;
      pointer.py = pointer.y;
      pointer.splash = 1.1;
    };
    window.addEventListener('themechange', onTheme);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      window.removeEventListener('themechange', onTheme);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        flat
        linear
        dpr={[1, 1.5]}
        orthographic
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      >
        <WaterSurface />
      </Canvas>
    </div>
  );
}
