"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useTheme } from "next-themes";
import {
  Component,
  useEffect,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { CameraRig } from "@/components/three/CameraRig";
import { HeroObject } from "@/components/three/HeroObject";
import { Particles } from "@/components/three/Particles";
import { SCENE_KNOBS } from "@/lib/scenePoses";
import { markSceneReady, setSceneTheme } from "@/lib/useSceneState";

interface ErrorBoundaryProps {
  children: ReactNode;
  onError: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function SceneRoot() {
  const { resolvedTheme } = useTheme();
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isLowTier, setIsLowTier] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTabActive, setIsTabActive] = useState(true);
  const [dpr, setDpr] = useState<[number, number]>(SCENE_KNOBS.dprDesktop);

  // Sinkronisasi tema dark/light dengan store 3D
  useEffect(() => {
    setSceneTheme(resolvedTheme !== "light");
  }, [resolvedTheme]);

  // Deteksi kemampuan WebGL, perangkat mobile/low-end, dan reduced-motion
  useEffect(() => {
    const hasWebGL = detectWebGLSupport();
    setWebglSupported(hasWebGL);

    if (!hasWebGL) {
      markSceneReady();
      return;
    }

    const mobileViewport = window.innerWidth < 768;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const cpuCores = navigator.hardwareConcurrency ?? 4;

    const mobileDevice = mobileViewport || coarsePointer;
    const lowTierDevice = cpuCores <= 4 && mobileDevice;

    setIsMobile(mobileDevice);
    setIsLowTier(lowTierDevice);
    setReducedMotion(prefersReduced);
    setDpr(
      lowTierDevice
        ? SCENE_KNOBS.dprLowFallback
        : mobileDevice
          ? SCENE_KNOBS.dprMobile
          : SCENE_KNOBS.dprDesktop
    );

    const handleVisibility = () => {
      setIsTabActive(!document.hidden);
    };

    const handleResize = () => {
      const nextMobile = window.innerWidth < 768;
      setIsMobile(nextMobile);
      setDpr(nextMobile ? SCENE_KNOBS.dprMobile : SCENE_KNOBS.dprDesktop);
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Fallback CSS gradient statis bila WebGL tidak tersedia atau gagal inisialisasi
  if (webglSupported === false) {
    return (
      <div
        aria-hidden="true"
        className="scene-fallback-bg pointer-events-none fixed inset-0 z-0"
      />
    );
  }

  if (webglSupported === null) {
    return null;
  }

  return (
    <CanvasErrorBoundary
      onError={() => {
        setWebglSupported(false);
        markSceneReady();
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <Canvas
          dpr={dpr}
          frameloop={isTabActive ? "always" : "never"}
          camera={{ position: [0, 0, 5.4], fov: 42, near: 0.1, far: 40 }}
          gl={{
            alpha: true,
            antialias: !isMobile && !isLowTier,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          style={{ pointerEvents: "none" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            markSceneReady();
          }}
        >
          <PerformanceMonitor
            onDecline={() => {
              setIsLowTier(true);
              setDpr(SCENE_KNOBS.dprLowFallback);
            }}
          />

          <ambientLight intensity={resolvedTheme === "light" ? 1.15 : 0.65} />
          <directionalLight
            position={[4, 5, 5]}
            intensity={resolvedTheme === "light" ? 1.8 : 1.5}
            color="#ffffff"
          />
          <pointLight
            position={[-4, -3, 3]}
            intensity={1.3}
            color={
              resolvedTheme === "light"
                ? SCENE_KNOBS.accentLight
                : SCENE_KNOBS.accentDark
            }
          />

          <CameraRig isMobile={isMobile} reducedMotion={reducedMotion} />
          <HeroObject
            isMobile={isMobile}
            isLowTier={isLowTier}
            reducedMotion={reducedMotion}
          />
          <Particles
            isMobile={isMobile}
            isLowTier={isLowTier}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}