/**
 * Shaders for the interactive particle sculpture.
 *
 * Every particle is animated on the GPU. No per-particle CPU work happens
 * after the buffers are uploaded once.
 */

export const PARTICLE_VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uPointScale;
uniform float uPointerForce;
uniform float uPointerRadius;
uniform float uIntensity;
uniform float uPointerActive;
uniform vec3 uPointer;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uHighlight;

attribute vec4 aRandom;
attribute vec3 aMetrics; // x: size, y: brightness, z: colour mix

varying vec3 vColor;
varying float vAlpha;
varying float vKind;

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

// Simplex 3D noise by Ian McEwan, Ashima Arts (MIT).
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;

  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

void main() {
  vec3 pos = position;
  float t = uTime;
  float seed = aRandom.x;

  // Coherent slow orbit. Displacement depends only on position (never on the
  // per-particle seed), so particles sharing a strand move together and the
  // braided filaments stay legible while they flow.
  float orbit = 0.12 * sin(t * 0.22 + pos.y * 0.6 + pos.z * 0.25)
    + 0.03 * sin(t * 0.35 + pos.x * 0.4);
  float cs = cos(orbit);
  float sn = sin(orbit);
  pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;

  // Gentle breathing of the whole sculpture.
  pos *= 1.0 + 0.02 * sin(t * 0.5 + pos.y * 0.5 + pos.z * 0.4);

  // Smooth divergence-free-looking flow from two coherent noise samples.
  // Because the field is continuous, nearby particles bend together.
  vec3 flowCoord = pos * 0.36 + vec3(0.0, t * 0.08, t * 0.05);
  float n1 = snoise(flowCoord);
  float n2 = snoise(flowCoord.yzx + vec3(4.1, -t * 0.07, 1.3));
  vec3 flow = vec3(n1, n2, n1 * n2 * 1.4);
  float flowAmplitude = 0.1 + aRandom.w * 0.12;
  pos += flow * flowAmplitude;

  // A soft travelling ripple keeps the ribbon feeling liquid.
  pos.y += 0.06 * sin(pos.x * 1.25 + pos.z * 0.6 + t * 0.55);

  // Localized pointer field: radial push plus a tangential swirl. When the
  // pointer leaves, uPointerActive falls to zero and particles recover.
  vec3 delta = pos - uPointer;
  delta.z *= 0.6;
  float dist = length(delta);
  float field = exp(-(dist * dist) / (uPointerRadius * uPointerRadius)) * uPointerActive;
  vec3 dir = delta / max(dist, 0.001);
  vec3 tangent = vec3(-delta.y, delta.x, 0.35 * sin(seed * 6.2831853 + t * 0.8));
  pos += (dir * (0.3 + aRandom.w * 0.34) + tangent * 0.3) * field * uPointerForce;

  // Colour: shift from electric cyan through aqua to ice highlights.
  float mixAmount = clamp(aMetrics.z + n1 * 0.14 + field * 0.2, 0.0, 1.0);
  vColor = mix(uColorA, uColorB, mixAmount);
  vColor += uHighlight * (0.28 * pow(aRandom.w, 5.0));

  float shimmer = 0.8 + 0.2 * sin(t * (0.55 + aRandom.y * 0.8) + seed * 6.2831853);
  vAlpha = aMetrics.y * shimmer * (1.0 + field * 0.45) * uIntensity;
  vKind = smoothstep(1.0, 2.5, aMetrics.x);

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  // Point sprites stay close to 6–18 CSS px so the strands read as silk.
  float perspective = 9.0 / max(2.4, -mvPosition.z);
  gl_PointSize = clamp(
    aMetrics.x * uPixelRatio * uPointScale * perspective * (3.4 + vKind * 1.25),
    2.8 * uPixelRatio,
    40.0 * uPixelRatio
  );
}
`;

export const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform float uOpacity;
uniform vec3 uHighlight;

varying vec3 vColor;
varying float vAlpha;
varying float vKind;

void main() {
  vec2 centered = gl_PointCoord - 0.5;
  float d = length(centered);

  if (d > 0.5) {
    discard;
  }

  // GLSL smoothstep requires edge0 < edge1, so the falloff is inverted here.
  float falloff = 1.0 - smoothstep(0.0, 0.5, d);
  float halo = pow(falloff, 2.2);
  float core = pow(falloff, 9.0);

  // Bright core + soft halo: overlap along each filament builds a silky glow.
  vec3 color = vColor * (1.0 + core * 1.15) + uHighlight * (core * 0.35);
  float alpha = clamp((halo * 1.02 + core * 0.72) * vAlpha * uOpacity * (0.86 + vKind * 0.3), 0.0, 1.0);

  gl_FragColor = vec4(color, alpha);
}
`;
