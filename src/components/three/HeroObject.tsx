"use client";

import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { damp, damp3, dampC, dampE } from "maath/easing";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { SCENE_KNOBS, getInterpolatedPose } from "@/lib/scenePoses";
import { sceneState } from "@/lib/useSceneState";

/**
 * Ubah path ini jika nama file atau ekstensi foto Anda berbeda (mis. "/images/foto-ilham.webp").
 * Pastikan file berada di dalam folder public/images/.
 */
const PROFILE_PHOTO_PATH = "/images/foto-ilham.png";

interface HeroObjectProps {
  isMobile: boolean;
  isLowTier: boolean;
  reducedMotion: boolean;
}

export function HeroObject({
  isMobile,
  isLowTier,
  reducedMotion,
}: HeroObjectProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const wireMeshRef = useRef<THREE.Mesh>(null);
  const ringMeshRef = useRef<THREE.Mesh>(null);
  const bezelMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const fallbackCoreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const [photoTexture, setPhotoTexture] = useState<THREE.Texture | null>(null);

  // Muat tekstur foto dengan aman (jika file belum ada, scene tetap berjalan tanpa error)
  useEffect(() => {
    let isMounted = true;
    let loadedTex: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      PROFILE_PHOTO_PATH,
      (tex) => {
        if (!isMounted) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = 4;
        tex.needsUpdate = true;
        loadedTex = tex;
        setPhotoTexture(tex);
      },
      undefined,
      () => {
        if (isMounted) setPhotoTexture(null);
      }
    );

    return () => {
      isMounted = false;
      if (loadedTex) {
        loadedTex.dispose();
      }
    };
  }, []);

  const segments = isLowTier ? 36 : isMobile ? 48 : 72;

  const {
    discGeometry,
    bezelGeometry,
    coinBodyGeometry,
    wireGeometry,
    ringGeometry,
  } = useMemo(() => {
    return {
      discGeometry: new THREE.CircleGeometry(0.98, segments),
      bezelGeometry: new THREE.TorusGeometry(1.0, 0.032, 16, segments),
      coinBodyGeometry: new THREE.CylinderGeometry(0.99, 0.99, 0.045, segments),
      wireGeometry: new THREE.IcosahedronGeometry(1.36, 1),
      ringGeometry: new THREE.TorusGeometry(
        1.68,
        0.008,
        12,
        isMobile ? 64 : 112
      ),
    };
  }, [segments, isMobile]);

  useEffect(() => {
    return () => {
      discGeometry.dispose();
      bezelGeometry.dispose();
      coinBodyGeometry.dispose();
      wireGeometry.dispose();
      ringGeometry.dispose();
    };
  }, [
    discGeometry,
    bezelGeometry,
    coinBodyGeometry,
    wireGeometry,
    ringGeometry,
  ]);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.1);
    const pose = getInterpolatedPose(
      sceneState.sectionFloat,
      isMobile,
      sceneState.isDark
    );

    if (rootGroupRef.current) {
      // 1. Posisi objek berpindah halus mengikuti section
      damp3(
        rootGroupRef.current.position,
        pose.objectPosition,
        SCENE_KNOBS.dampingObjectPosition,
        dt
      );

      // 2. Skala objek mengikuti section
      damp3(
        rootGroupRef.current.scale,
        [pose.objectScale, pose.objectScale, pose.objectScale],
        SCENE_KNOBS.dampingObjectPosition,
        dt
      );

      // 3. Sudut medali tetap menghadap depan agar foto selalu terbaca jelas,
      // namun tetap bereaksi lembut terhadap scroll & gerakan kursor/sentuhan
      const scrollTiltX = Math.sin(pose.objectRotation[0]) * 0.14;
      const scrollTiltY = Math.sin(pose.objectRotation[1]) * 0.22;

      const pointerTiltX = reducedMotion
        ? 0
        : -sceneState.pointer.y * SCENE_KNOBS.objectPointerTilt;
      const pointerTiltY = reducedMotion
        ? 0
        : sceneState.pointer.x * SCENE_KNOBS.objectPointerTilt;

      dampE(
        rootGroupRef.current.rotation,
        [
          scrollTiltX + pointerTiltX,
          scrollTiltY + pointerTiltY,
          pose.objectRotation[2] * 0.25,
        ],
        SCENE_KNOBS.dampingObjectRotation,
        dt
      );
    }

    // 4. Sangkar wireframe & cincin orbit terus berputar pelan di sekeliling foto
    if (!reducedMotion) {
      if (wireMeshRef.current) {
        wireMeshRef.current.rotation.y +=
          dt * SCENE_KNOBS.wireframeRotationSpeed;
        wireMeshRef.current.rotation.x +=
          dt * (SCENE_KNOBS.wireframeRotationSpeed * 0.45);
      }

      if (ringMeshRef.current) {
        ringMeshRef.current.rotation.z += dt * 0.07;
      }
    }

    // 5. Transisi warna bingkai & wireframe antar section
    if (bezelMatRef.current) {
      dampC(
        bezelMatRef.current.color,
        pose.accentHex,
        SCENE_KNOBS.dampingColor,
        dt
      );
      dampC(
        bezelMatRef.current.emissive,
        pose.accentHex,
        SCENE_KNOBS.dampingColor,
        dt
      );
    }

    if (fallbackCoreMatRef.current) {
      dampC(
        fallbackCoreMatRef.current.color,
        pose.accentHex,
        SCENE_KNOBS.dampingColor,
        dt
      );
    }

    if (wireMatRef.current) {
      dampC(
        wireMatRef.current.color,
        pose.accentHex,
        SCENE_KNOBS.dampingColor,
        dt
      );
      damp(wireMatRef.current, "opacity", pose.wireframeOpacity, 0.35, dt);
    }

    if (ringMatRef.current) {
      dampC(
        ringMatRef.current.color,
        pose.accentHex,
        SCENE_KNOBS.dampingColor,
        dt
      );
      damp(
        ringMatRef.current,
        "opacity",
        pose.wireframeOpacity * 0.75,
        0.35,
        dt
      );
    }
  });

  const medallionContent = (
    <group>
      {/* Badan koin/medali 3D tipis */}
      <mesh geometry={coinBodyGeometry} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial
          ref={fallbackCoreMatRef}
          color={SCENE_KNOBS.accentDark}
          roughness={0.35}
          metalness={0.8}
        />
      </mesh>

      {/* Sisi depan: Foto Profil */}
      <mesh geometry={discGeometry} position={[0, 0, 0.025]}>
        {photoTexture ? (
          <meshBasicMaterial map={photoTexture} toneMapped={false} />
        ) : (
          <meshStandardMaterial
            color="#111114"
            roughness={0.4}
            metalness={0.6}
          />
        )}
      </mesh>

      {/* Sisi belakang: Foto Profil (agar tetap rapi jika dilihat dari sudut ekstrem) */}
      <mesh
        geometry={discGeometry}
        position={[0, 0, -0.025]}
        rotation={[0, Math.PI, 0]}
      >
        {photoTexture ? (
          <meshBasicMaterial map={photoTexture} toneMapped={false} />
        ) : (
          <meshStandardMaterial
            color="#111114"
            roughness={0.4}
            metalness={0.6}
          />
        )}
      </mesh>

      {/* Bingkai logam aksen emerald di sekeliling foto */}
      <mesh geometry={bezelGeometry}>
        <meshStandardMaterial
          ref={bezelMatRef}
          color={SCENE_KNOBS.accentDark}
          emissive={SCENE_KNOBS.accentDark}
          emissiveIntensity={0.25}
          roughness={0.25}
          metalness={0.85}
        />
      </mesh>

      {/* Sangkar geodetik wireframe di belakang foto agar wajah tetap bersih */}
      <mesh
        ref={wireMeshRef}
        geometry={wireGeometry}
        position={[0, 0, -0.55]}
      >
        <meshBasicMaterial
          ref={wireMatRef}
          color={SCENE_KNOBS.accentDark}
          wireframe
          transparent
          opacity={0.16}
          depthWrite={false}
        />
      </mesh>

      {/* Cincin orbit presisi */}
      <mesh
        ref={ringMeshRef}
        geometry={ringGeometry}
        rotation={[Math.PI * 0.36, Math.PI * 0.14, 0]}
      >
        <meshBasicMaterial
          ref={ringMatRef}
          color={SCENE_KNOBS.accentDark}
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>
    </group>
  );

  return (
    <group ref={rootGroupRef} position={[1.55, 0.08, 0]}>
      {reducedMotion ? (
        medallionContent
      ) : (
        <Float
          speed={SCENE_KNOBS.floatSpeed}
          rotationIntensity={SCENE_KNOBS.floatRotationIntensity * 0.5}
          floatIntensity={SCENE_KNOBS.floatIntensity}
        >
          {medallionContent}
        </Float>
      )}
    </group>
  );
}