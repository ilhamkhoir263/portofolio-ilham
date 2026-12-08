"use client";

import { useFrame } from "@react-three/fiber";
import { damp3 } from "maath/easing";
import { useRef } from "react";
import * as THREE from "three";
import { SCENE_KNOBS, getInterpolatedPose } from "@/lib/scenePoses";
import { sceneState } from "@/lib/useSceneState";

interface CameraRigProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

export function CameraRig({ isMobile, reducedMotion }: CameraRigProps) {
  const lookAtTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.1);
    const pose = getInterpolatedPose(
      sceneState.sectionFloat,
      isMobile,
      sceneState.isDark
    );

    const parallaxX = reducedMotion
      ? 0
      : sceneState.pointer.x * SCENE_KNOBS.cameraPointerParallax;
    const parallaxY = reducedMotion
      ? 0
      : sceneState.pointer.y * (SCENE_KNOBS.cameraPointerParallax * 0.7);

    damp3(
      camera.position,
      [
        pose.cameraPosition[0] + parallaxX,
        pose.cameraPosition[1] + parallaxY,
        pose.cameraPosition[2],
      ],
      SCENE_KNOBS.dampingCamera,
      dt
    );

    damp3(
      lookAtTarget.current,
      pose.cameraLookAt,
      SCENE_KNOBS.dampingCamera,
      dt
    );

    camera.lookAt(lookAtTarget.current);
  });

  return null;
}