// Full-screen ink-in-water background with a cursor-driven water ripple.
// The ripple is a height field simulated on the GPU (simple wave equation,
// ping-ponged between two render targets); the background reads its slope
// to refract and light the surface. Kept low contrast so type stays legible.

export const quadVertex = /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const simFragment = /* glsl */ `
precision highp float;
varying vec2 vUv;

uniform sampler2D uState;
uniform vec2 uTexel;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec2 uPrevMouse;
uniform float uForce;
uniform float uRadius;
uniform float uDamping;

void main(){
  vec4 c = texture2D(uState, vUv);
  float l = texture2D(uState, vUv - vec2(uTexel.x, 0.0)).r;
  float r = texture2D(uState, vUv + vec2(uTexel.x, 0.0)).r;
  float d = texture2D(uState, vUv - vec2(0.0, uTexel.y)).r;
  float u = texture2D(uState, vUv + vec2(0.0, uTexel.y)).r;

  // r = current height, g = previous height
  float h = (l + r + u + d) * 0.5 - c.g;
  h *= uDamping;

  // drop along the segment the cursor travelled this frame
  vec2 p = vUv * uRes;
  vec2 a = uPrevMouse * uRes;
  vec2 b = uMouse * uRes;
  vec2 pa = p - a, ba = b - a;
  float t = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
  float dist = length(pa - ba * t);
  h += uForce * smoothstep(uRadius, 0.0, dist);

  gl_FragColor = vec4(h, c.r, 0.0, 1.0);
}
`;

export const bgFragment = /* glsl */ `
precision highp float;
varying vec2 vUv;

uniform sampler2D uRipple;
uniform vec2 uRippleTexel;
uniform float uTime;
uniform float uMorph;
uniform float uScroll;
uniform float uStrength;
uniform float uLines;
uniform float uLight;
uniform vec2 uRes;
uniform vec3 uBg;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), u.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++){ v += a * vnoise(p); p = r * p * 2.02; a *= 0.5; }
  return v;
}

vec3 accentFor(float m){
  vec3 c = mix(uA, uB, clamp(m, 0.0, 1.0));
  c = mix(c, uC, clamp(m - 1.0, 0.0, 1.0));
  c = mix(c, uA, clamp(m - 2.0, 0.0, 1.0));
  return c;
}

void main(){
  // ripple slope
  float hL = texture2D(uRipple, vUv - vec2(uRippleTexel.x, 0.0)).r;
  float hR = texture2D(uRipple, vUv + vec2(uRippleTexel.x, 0.0)).r;
  float hD = texture2D(uRipple, vUv - vec2(0.0, uRippleTexel.y)).r;
  float hU = texture2D(uRipple, vUv + vec2(0.0, uRippleTexel.y)).r;
  vec2 grad = vec2(hR - hL, hU - hD);

  // refraction
  vec2 uv = vUv + grad * 0.028;

  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y) * 1.35;
  p.y -= uScroll * 0.00018;
  float t = uTime * 0.04;

  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 2.6 * q + vec2(1.7, 9.2) + t * 1.4), fbm(p + 2.6 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p + 2.4 * r);

  vec3 accent = accentFor(uMorph);
  vec3 col = uBg;

  float ink = smoothstep(0.42, 0.95, f);
  col = mix(col, accent, ink * uStrength);
  col = mix(col, uC, smoothstep(0.55, 1.1, length(r)) * uStrength * 0.35);

  // faint topographic lines — they make the refraction visible
  float h = f * 14.0;
  float line = 1.0 - smoothstep(0.0, fwidth(h) * 1.4, abs(fract(h) - 0.5) - 0.46);
  col = mix(col, accent, line * uLines * (0.35 + ink));

  // light on the water surface: crests catch light, troughs fall into shade
  float shade = dot(grad, normalize(vec2(-0.55, 0.85)));
  vec3 glint = mix(vec3(1.0, 0.95, 0.88), vec3(1.0), uLight);
  col += glint * clamp(shade, 0.0, 1.0) * mix(0.32, 0.22, uLight);
  col -= vec3(clamp(-shade, 0.0, 1.0)) * mix(0.16, 0.12, uLight);
  col = mix(col, accent, clamp(length(grad) * 0.6, 0.0, 0.15));

  float v = smoothstep(0.35, 1.15, length((vUv - 0.5) * vec2(aspect, 1.0)) * 1.1);
  col *= mix(1.0, mix(0.72, 0.94, uLight), v);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;
