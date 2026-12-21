import * as THREE from "three";

const TAU = Math.PI * 2;

function createRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state += 0x6d2b79f5;
    let value = state;

    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);

    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function rotatePoint(
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
  rz: number,
) {
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;

  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x2 = x * cosY + z1 * sinY;
  const z2 = -x * sinY + z1 * cosY;

  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);

  return {
    x: x2 * cosZ - y1 * sinZ,
    y: x2 * sinZ + y1 * cosZ,
    z: z2,
  };
}

type Point3 = [number, number, number];

/**
 * Three phase-shifted strands of a flowing infinity loop. Each ribbon has its
 * own scale and vertical bias, so the paths weave around one another and open
 * up into an airy figure-eight silhouette.
 */
const RIBBON_CONFIG = [
  { shift: 0, scale: 1, yOffset: 0 },
  { shift: 0.5, scale: 0.9, yOffset: 0.22 },
  { shift: -0.45, scale: 0.82, yOffset: -0.28 },
] as const;

function flowCurve(t: number, ribbon: number): Point3 {
  const config = RIBBON_CONFIG[ribbon];
  const u = t + config.shift;
  const lobe = 2 * u + 0.4 + ribbon * 0.18;

  const rawX = 3.05 * config.scale * Math.sin(u);
  const rawY = 1.55 * config.scale * Math.sin(lobe) + config.yOffset;
  const rawZ =
    (1.15 * Math.cos(u) + 0.35 * Math.sin(lobe + 0.7)) * config.scale;

  const rotated = rotatePoint(rawX, rawY, rawZ, -0.26, 0.42, 0.16);

  return [rotated.x, rotated.y, rotated.z];
}

function normalize(v: Point3): Point3 {
  const length = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / length, v[1] / length, v[2] / length];
}

function cross(a: Point3, b: Point3): Point3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

/** Approximate point, normal, and binormal of the flow curve at t. */
function flowFrame(t: number, ribbon: number) {
  const epsilon = 0.01;
  const current = flowCurve(t, ribbon);
  const ahead = flowCurve(t + epsilon, ribbon);
  const behind = flowCurve(t - epsilon, ribbon);

  const tangent = normalize([
    ahead[0] - behind[0],
    ahead[1] - behind[1],
    ahead[2] - behind[2],
  ]);

  // A stable up reference keeps the ribbon frame continuous around the loop.
  const normal = normalize(cross(tangent, [0, 1, 0]));
  const binormal = normalize(cross(tangent, normal));

  return { current, normal, binormal };
}

/**
 * Builds the static particle sculpture rendered as a single draw call.
 *
 *  - 72% silk: fine filaments twisted into three weaving infinity ribbons
 *  - 18% vapour: a thin luminous haze wrapped around each ribbon
 *  - 10% dust: sparse ambient particles that extend the form into the frame
 *
 * Every particle is animated in the vertex shader; the buffers never change.
 */
export function createParticleGeometry(count: number) {
  const random = createRandom(0x5a17c0de);
  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 4);
  const metrics = new Float32Array(count * 3);

  const gaussian = () => random() + random() + random() - 1.5;

  const ribbonCount = RIBBON_CONFIG.length;
  // Lanes around each ribbon's flattened elliptical cross-section. Keeping the
  // count low leaves enough particles per lane that filaments read as lines.
  const laneCount = 8;

  for (let index = 0; index < count; index += 1) {
    const kindRoll = random();
    const isSilk = kindRoll < 0.72;
    const isVapour = !isSilk && kindRoll < 0.9;

    let x = 0;
    let y = 0;
    let z = 0;
    let size = 1.6;
    let brightness = 0.5;
    let colorMix = 0.4;

    if (isSilk || isVapour) {
      const ribbon = Math.floor(random() * ribbonCount);
      const t = random() * TAU;
      const { current, normal, binormal } = flowFrame(t, ribbon);

      let twistAngle: number;
      let radius: number;
      let flatness: number;
      let jitter: number;

      if (isSilk) {
        const lane = Math.floor(random() * laneCount);
        twistAngle =
          (lane / laneCount) * TAU +
          t * (1.1 + ribbon * 0.12) +
          ribbon * 0.9 +
          gaussian() * 0.03;
        radius = (0.28 + ribbon * 0.015) * (0.8 + random() * 0.4) + gaussian() * 0.02;
        flatness = 0.5;
        jitter = 0.015;
        colorMix =
          0.34 +
          0.36 * (0.5 + 0.5 * Math.sin(t * 2 + ribbon * 1.8)) +
          (random() - 0.5) * 0.24;
      } else {
        twistAngle = random() * TAU + t * 0.6;
        radius = 0.36 + Math.pow(random(), 1.25) * 0.72;
        flatness = 0.72;
        jitter = 0.16;
        colorMix = random();
      }

      const offsetN = Math.cos(twistAngle) * radius;
      const offsetB = Math.sin(twistAngle) * radius * flatness;

      x = current[0] + normal[0] * offsetN + binormal[0] * offsetB;
      y = current[1] + normal[1] * offsetN + binormal[1] * offsetB;
      z = current[2] + normal[2] * offsetN + binormal[2] * offsetB;

      x += gaussian() * jitter;
      y += gaussian() * jitter;
      z += gaussian() * jitter;

      if (isSilk) {
        size = 1.25 + Math.pow(random(), 2) * 1.65;
        brightness = 0.58 + Math.pow(random(), 1.4) * 0.5;
        // A few brighter particles act as glints travelling along the silk.
        if (random() < 0.07) {
          size += 0.65;
          brightness += 0.3;
        }
      } else {
        size = 0.9 + Math.pow(random(), 2) * 1.5;
        brightness = 0.18 + Math.pow(random(), 1.6) * 0.3;
      }
    } else {
      const theta = random() * TAU;
      const cosPhi = 2 * random() - 1;
      const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
      const radius = 2.1 + Math.pow(random(), 0.7) * 2.4;

      x = radius * sinPhi * Math.cos(theta) * 1.05;
      y = radius * cosPhi * 0.52;
      z = radius * sinPhi * Math.sin(theta) * 0.8;

      const rotated = rotatePoint(x, y, z, -0.26, 0.42, 0.16);
      x = rotated.x;
      y = rotated.y;
      z = rotated.z;

      size = 0.8 + Math.pow(random(), 2) * 1.2;
      brightness = 0.12 + random() * 0.2;
      colorMix = random();
    }

    const offset = index * 3;
    positions[offset] = x;
    positions[offset + 1] = y;
    positions[offset + 2] = z;

    const randomOffset = index * 4;
    randoms[randomOffset] = random();
    randoms[randomOffset + 1] = random();
    randoms[randomOffset + 2] = random();
    randoms[randomOffset + 3] = random();

    const metricOffset = index * 3;
    metrics[metricOffset] = size;
    metrics[metricOffset + 1] = brightness;
    metrics[metricOffset + 2] = Math.min(1, Math.max(0, colorMix));
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 4));
  geometry.setAttribute("aMetrics", new THREE.BufferAttribute(metrics, 3));

  return geometry;
}
