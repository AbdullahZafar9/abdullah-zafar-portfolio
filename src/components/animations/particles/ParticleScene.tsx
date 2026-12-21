"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { createParticleGeometry } from "./geometry";
import { PARTICLE_FRAGMENT_SHADER, PARTICLE_VERTEX_SHADER } from "./shaders";

export interface ParticlePointerState {
  x: number;
  y: number;
  active: number;
}

interface ParticleSculptureProps {
  count: number;
  color: string;
  secondaryColor: string;
  highlightColor: string;
  blending: "additive" | "normal";
  intensity: number;
  interactionStrength: number;
  speed: number;
  opacity: number;
  animated: boolean;
  active: boolean;
  pointer: RefObject<ParticlePointerState>;
}

interface ParticleSceneProps extends ParticleSculptureProps {
  maxDpr: number;
}

type RgbTuple = [number, number, number];

function hexToRgbVector(hex: string, fallback: RgbTuple) {
  let value = hex.trim().replace("#", "");

  if (value.length === 3) {
    value = value
      .split("")
      .map((character) => character + character)
      .join("");
  }

  if (!/^[0-9a-fA-F]{6}$/.test(value)) {
    return new THREE.Vector3(...fallback);
  }

  const numeric = Number.parseInt(value, 16);

  return new THREE.Vector3(
    ((numeric >> 16) & 255) / 255,
    ((numeric >> 8) & 255) / 255,
    (numeric & 255) / 255,
  );
}

function createUniforms(
  color: string,
  secondaryColor: string,
  highlightColor: string,
  interactionStrength: number,
  intensity: number,
  opacity: number,
) {
  return {
    uTime: { value: 0 },
    uPixelRatio: { value: 1 },
    uPointScale: { value: 1 },
    uPointerForce: { value: interactionStrength },
    uPointerRadius: { value: 1.45 },
    uIntensity: { value: intensity },
    uPointerActive: { value: 0 },
    uOpacity: { value: opacity },
    uPointer: { value: new THREE.Vector3(0, 0, 0) },
    uColorA: { value: hexToRgbVector(color, [0.26, 0.851, 0.961]) },
    uColorB: { value: hexToRgbVector(secondaryColor, [0.322, 0.878, 0.694]) },
    uHighlight: { value: hexToRgbVector(highlightColor, [0.498, 0.659, 1]) },
  };
}

function PerformanceGuard({
  active,
  animated,
}: {
  active: boolean;
  animated: boolean;
}) {
  const sample = useRef({ frames: 0, elapsed: 0, warmup: 0 });

  useFrame((state, delta) => {
    const current = sample.current;

    if (!active || !animated) {
      current.frames = 0;
      current.elapsed = 0;
      return;
    }

    // Ignore shader compilation and first-frame spikes.
    if (current.warmup < 45) {
      current.warmup += 1;
      return;
    }

    // Ignore tab-switch background gaps.
    if (delta > 0.1) return;

    current.frames += 1;
    current.elapsed += delta;

    if (current.frames < 80) return;

    const averageFrameTime = current.elapsed / current.frames;
    const pixelRatio = state.gl.getPixelRatio();

    if (averageFrameTime > 1 / 45 && pixelRatio > 1) {
      const nextPixelRatio = Math.max(1, Number((pixelRatio - 0.25).toFixed(2)));
      if (nextPixelRatio < pixelRatio) {
        state.gl.setPixelRatio(nextPixelRatio);
      }
    }

    current.frames = 0;
    current.elapsed = 0;
  });

  return null;
}

function ParticleSculpture({
  count,
  color,
  secondaryColor,
  highlightColor,
  blending,
  intensity,
  interactionStrength,
  speed,
  opacity,
  animated,
  active,
  pointer,
}: ParticleSculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const simulation = useRef({ time: 0, x: 0, y: 0, active: 0 });

  const geometry = useMemo(() => createParticleGeometry(count), [count]);

  const uniforms = useMemo(
    () =>
      createUniforms(
        color,
        secondaryColor,
        highlightColor,
        interactionStrength,
        intensity,
        opacity,
      ),
    // Initial values only. Live values are synced to the GPU every frame below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  // Aliasing through a ref gives the animation loop a stable mutable handle.
  const uniformsRef = useRef(uniforms);
  const pointerWorld = useMemo(() => new THREE.Vector3(), []);
  const tempMatrix = useMemo(() => new THREE.Matrix4(), []);

  const { camera, size } = useThree();
  const aspect = size.width / Math.max(1, size.height);

  const layout =
    aspect >= 1.3
      ? { cameraZ: 8.4, scale: 1.04, offsetX: 0.2, offsetY: -0.02 }
      : aspect >= 0.72
        ? { cameraZ: 9.4, scale: 0.96, offsetX: 0.16, offsetY: 0.04 }
        : { cameraZ: 11.2, scale: 0.92, offsetX: 0, offsetY: 0.16 };

  useEffect(() => {
    camera.position.set(0, 0, layout.cameraZ);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, layout.cameraZ]);

  useEffect(() => {
    uniforms.uColorA.value.copy(hexToRgbVector(color, [0.26, 0.851, 0.961]));
    uniforms.uColorB.value.copy(
      hexToRgbVector(secondaryColor, [0.322, 0.878, 0.694]),
    );
    uniforms.uHighlight.value.copy(
      hexToRgbVector(highlightColor, [0.498, 0.659, 1]),
    );
  }, [color, secondaryColor, highlightColor, uniforms]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    const material = materialRef.current;

    return () => {
      material?.dispose();
    };
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const sim = simulation.current;
    const canInteract = animated && active;

    if (canInteract) {
      sim.time += delta * speed;
    }

    const pointerState = pointer.current;
    const targetX = canInteract ? (pointerState?.x ?? 0) : 0;
    const targetY = canInteract ? (pointerState?.y ?? 0) : 0;
    const targetActive = canInteract ? (pointerState?.active ?? 0) : 0;
    const smoothing = 1 - Math.exp(-delta * 5.5);

    sim.x += (targetX - sim.x) * smoothing;
    sim.y += (targetY - sim.y) * smoothing;
    sim.active += (targetActive - sim.active) * smoothing;

    const perspectiveCamera = camera as THREE.PerspectiveCamera;
    const visibleHeight =
      2 *
      Math.tan(THREE.MathUtils.degToRad(perspectiveCamera.fov * 0.5)) *
      layout.cameraZ;
    const visibleWidth = visibleHeight * aspect;

    const group = groupRef.current;

    if (group) {
      group.position.set(
        layout.offsetX * visibleWidth,
        layout.offsetY * visibleHeight,
        0,
      );
      group.scale.setScalar(layout.scale);
      group.rotation.x =
        0.06 + Math.sin(sim.time * 0.09 + 1.2) * 0.05 - sim.y * 0.08;
      group.rotation.y =
        -0.1 + Math.sin(sim.time * 0.11) * 0.16 + sim.x * 0.15;
      group.rotation.z = 0.02 + Math.sin(sim.time * 0.07 + 0.5) * 0.03;
    }

    // The field is applied in the sculpture's local space, so screen-space
    // pointer coordinates are mapped through the current group transform.
    pointerWorld.set(
      sim.x * visibleWidth * 0.5,
      sim.y * visibleHeight * 0.5,
      0,
    );
    if (group) {
      group.updateMatrixWorld();
      pointerWorld.applyMatrix4(tempMatrix.copy(group.matrixWorld).invert());
    }

    const activeUniforms = uniformsRef.current;
    activeUniforms.uTime.value = sim.time;
    activeUniforms.uPointer.value.copy(pointerWorld);
    activeUniforms.uPointerActive.value = sim.active;
    activeUniforms.uPointerForce.value = interactionStrength;
    activeUniforms.uIntensity.value = intensity;
    activeUniforms.uOpacity.value = opacity;
    activeUniforms.uPixelRatio.value = state.gl.getPixelRatio();
    activeUniforms.uPointScale.value = layout.cameraZ / 8.2;
  });

  return (
    <>
      <group ref={groupRef}>
        <points geometry={geometry} frustumCulled={false}>
          <shaderMaterial
            key={blending}
            ref={materialRef}
            vertexShader={PARTICLE_VERTEX_SHADER}
            fragmentShader={PARTICLE_FRAGMENT_SHADER}
            uniforms={uniforms}
            transparent
            depthTest={false}
            depthWrite={false}
            blending={
              blending === "normal"
                ? THREE.NormalBlending
                : THREE.AdditiveBlending
            }
          />
        </points>
      </group>
      <PerformanceGuard active={active} animated={animated} />
    </>
  );
}

export default function ParticleScene({
  maxDpr,
  animated,
  active,
  ...sculptureProps
}: ParticleSceneProps) {
  const frameloop = !animated ? "demand" : active ? "always" : "never";

  return (
    <Canvas
      frameloop={frameloop}
      dpr={[1, maxDpr]}
      camera={{ position: [0, 0, 8.6], fov: 40, near: 0.1, far: 60 }}
      gl={{
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        premultipliedAlpha: false,
        preserveDrawingBuffer: false,
        powerPreference: "high-performance",
      }}
      fallback={<div className="absolute inset-0" aria-hidden="true" />}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
      }}
    >
      <ParticleSculpture animated={animated} active={active} {...sculptureProps} />
    </Canvas>
  );
}
