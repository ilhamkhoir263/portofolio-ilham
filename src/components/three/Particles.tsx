"use client";

import { useFrame } from "@react-three/fiber";
import { dampC } from "maath/easing";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SCENE_KNOBS, getInterpolatedPose } from "@/lib/scenePoses";
import { sceneState } from "@/lib/useSceneState";

interface ParticlesProps {
  isMobile: boolean;
  isLowTier: boolean;
  reducedMotion: boolean;
}

export function Particles({
  isMobile,
  isLowTier,
  reducedMotion,
}: ParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  const count = isLowTier
    ? Math.floor(SCENE_KNOBS.particleCountMobile * 0.6)
    : isMobile
      ? SCENE_KNOBS.particleCountMobile
      : SCENE_KNOBS.particleCountDesktop;

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    // Pseudo-random deterministik agar bebas hydration/render variance
    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      positions[i3] = (nextRand() - 0.5) * 16;
      positions[i3 + 1] = (nextRand() - 0.5) * 12;
      positions[i3 + 2] = -1.5 - nextRand() * 9;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.1);

    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y += dt * SCENE_KNOBS.particleDriftSpeed;
      pointsRef.current.rotation.x =
        Math.sin(sceneState.scrollProgress * Math.PI) * 0.08;
    }

    if (materialRef.current) {
      const pose = getInterpolatedPose(
        sceneState.sectionFloat,
        isMobile,
        sceneState.isDark
      );
      dampC(
        materialRef.current.color,
        pose.accentHex,
        SCENE_KNOBS.dampingColor,
        dt
      );
      materialRef.current.opacity = sceneState.isDark ? 0.42 : 0.34;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        ref={materialRef}
        color={SCENE_KNOBS.accentDark}
        size={isMobile ? 0.035 : 0.03}
        sizeAttenuation
        transparent
        opacity={0.42}
        depthWrite={false}
      />
    </points>
  );
}