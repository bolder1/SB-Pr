// Ambient gradient-field shader — domain-warped value-noise fbm, a warm aura
// that follows the (lerped) cursor, a faint figma-blue counter-glow, and grain.
// No geometry, no textures. Kept intentionally low-contrast and dark.

export const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uMouse;
  uniform float uScroll;
  uniform vec2  uResolution;
  uniform vec3  uColorBg;
  uniform vec3  uColorAccent;
  uniform vec3  uColorAccent2;
  uniform vec3  uColorFigma;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vUv;
    p.x *= aspect;

    float t = uTime * 0.03;

    // domain warp
    vec2 q = vec2(fbm(p * 1.2 + t), fbm(p * 1.2 + vec2(5.2, 1.3) - t));
    float n = fbm(p * 1.6 + q * 1.5 + t * 0.5);

    // base dark vertical gradient, drifting slightly with scroll
    float grad = smoothstep(0.0, 1.0, vUv.y + uScroll * 0.15);
    vec3 col = mix(uColorBg, uColorBg * 1.6, grad * 0.5);

    // warm aura following the lerped cursor
    vec2 m = uMouse;
    m.x *= aspect;
    float dist = distance(p, m);
    float aura = smoothstep(0.9, 0.0, dist) * (0.35 + 0.25 * n);
    vec3 warm = mix(uColorAccent2, uColorAccent, n);
    col += warm * aura * 0.5;

    // faint figma-blue counter-glow drifting with noise
    float glow = smoothstep(0.85, 0.0, distance(p, vec2(0.2 + 0.1 * sin(t), 0.82))) * n;
    col += uColorFigma * glow * 0.05;

    // subtle field tint
    col += (n - 0.5) * 0.04;

    // film grain
    float g = hash(vUv * uResolution.xy * 0.5 + fract(uTime));
    col += (g - 0.5) * 0.035;

    gl_FragColor = vec4(col, 1.0);
  }
`;
