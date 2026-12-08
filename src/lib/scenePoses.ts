export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "education"
  | "contact";

export const SECTION_ORDER: readonly SectionId[] = [
  "hero",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "contact",
] as const;

export interface SectionPose {
  /** Posisi kamera [x, y, z] di desktop */
  cameraPosition: [number, number, number];
  /** Posisi kamera [x, y, z] di mobile (sedikit lebih mundur agar teks tetap lega) */
  cameraPositionMobile: [number, number, number];
  /** Titik fokus kamera [x, y, z] */
  cameraLookAt: [number, number, number];
  /** Posisi objek utama [x, y, z] di desktop */
  objectPosition: [number, number, number];
  /** Posisi objek utama [x, y, z] di mobile */
  objectPositionMobile: [number, number, number];
  /** Skala objek utama */
  objectScale: number;
  /** Offset rotasi objek [x, y, z] dalam radian */
  objectRotation: [number, number, number];
  /** Intensitas distorsi organik MeshDistortMaterial (0.1 - 0.6) */
  distort: number;
  /** Warna aksen material pada dark mode (keluarga emerald agar konsisten) */
  accentDark: string;
  /** Warna aksen material pada light mode */
  accentLight: string;
  /** Opasitas wireframe teknis di sekeliling objek */
  wireframeOpacity: number;
}

/**
 * KNOB UTAMA SCENE 3D
 * Ubah nilai di objek ini untuk menyesuaikan rasa gerak, warna, dan kepadatan visual.
 */
export const SCENE_KNOBS = {
  /** Warna dasar aksen portofolio */
  accentDark: "#34d399",
  accentLight: "#047857",

  /** Kecepatan rotasi idle objek utama (radian/detik) */
  heroRotationSpeed: 0.14,
  wireframeRotationSpeed: -0.08,

  /** Gerakan mengambang (Float dari drei) */
  floatSpeed: 1.5,
  floatIntensity: 0.45,
  floatRotationIntensity: 0.25,

  /** Kecepatan gelombang distorsi permukaan */
  distortSpeed: 1.6,

  /** Sensitivitas kemiringan objek & kamera terhadap kursor/sentuhan */
  objectPointerTilt: 0.34,
  cameraPointerParallax: 0.32,

  /** Kelembutan inersia/damping (makin besar angka = makin lambat & lembut) */
  dampingCamera: 0.38,
  dampingObjectPosition: 0.34,
  dampingObjectRotation: 0.28,
  dampingColor: 0.45,

  /** Kepadatan partikel kedalaman latar */
  particleCountDesktop: 220,
  particleCountMobile: 75,
  particleDriftSpeed: 0.018,

  /** Batas DPR untuk menjaga performa 60fps desktop & 30fps+ mobile */
  dprDesktop: [1, 1.5] as [number, number],
  dprMobile: [1, 1.25] as [number, number],
  dprLowFallback: [1, 1] as [number, number],
} as const;

/**
 * POSE SCENE PER SECTION
 * Tiap section memiliki posisi kamera, skala, distorsi, dan nuansa warna aksen sendiri.
 */
export const SECTION_POSES: Record<SectionId, SectionPose> = {
 hero: {
    cameraPosition: [0, 0, 5.4],
    cameraPositionMobile: [0, 0.1, 6.6],
    cameraLookAt: [0, 0, 0],
    objectPosition: [2.05, 0.05, 0],
    objectPositionMobile: [0, -0.45, -1.1],
    objectScale: 1.05,
    objectRotation: [0.15, 0.2, 0],
    distort: 0.34,
    accentDark: "#34d399",
    accentLight: "#047857",
    wireframeOpacity: 0.16,
  },
  about: {
    cameraPosition: [-0.25, 0.15, 5.9],
    cameraPositionMobile: [0, 0.2, 6.9],
    cameraLookAt: [0, 0, 0],
    objectPosition: [2.25, -0.35, -1.25],
    objectPositionMobile: [0.65, -0.45, -1.7],
    objectScale: 0.85,
    objectRotation: [0.55, 1.15, 0.15],
    distort: 0.24,
    accentDark: "#2dd4bf",
    accentLight: "#0f766e",
    wireframeOpacity: 0.2,
  },
  skills: {
    cameraPosition: [0.2, 0.45, 6.2],
    cameraPositionMobile: [0, 0.3, 7.1],
    cameraLookAt: [0, 0.1, 0],
    objectPosition: [0.15, 0.2, -1.3],
    objectPositionMobile: [0, 0.15, -1.7],
    objectScale: 0.92,
    objectRotation: [1.05, 2.1, -0.25],
    distort: 0.18,
    accentDark: "#10b981",
    accentLight: "#059669",
    wireframeOpacity: 0.42,
  },
  projects: {
    cameraPosition: [0.65, -0.15, 5.6],
    cameraPositionMobile: [0, -0.1, 6.7],
    cameraLookAt: [0.25, -0.05, 0],
    objectPosition: [1.85, -0.25, -0.6],
    objectPositionMobile: [0.55, -0.25, -1.3],
    objectScale: 1.18,
    objectRotation: [1.65, 3.05, 0.3],
    distort: 0.38,
    accentDark: "#34d399",
    accentLight: "#047857",
    wireframeOpacity: 0.26,
  },
  experience: {
    cameraPosition: [-0.6, -0.2, 5.9],
    cameraPositionMobile: [0, -0.15, 6.9],
    cameraLookAt: [-0.25, 0, 0],
    objectPosition: [-1.85, 0.2, -0.7],
    objectPositionMobile: [-0.5, 0.1, -1.4],
    objectScale: 1.05,
    objectRotation: [2.2, 4.1, -0.15],
    distort: 0.22,
    accentDark: "#6ee7b7",
    accentLight: "#065f46",
    wireframeOpacity: 0.34,
  },
  education: {
    cameraPosition: [0.35, 0.2, 6.1],
    cameraPositionMobile: [0, 0.1, 7.0],
    cameraLookAt: [0.1, 0, 0],
    objectPosition: [1.45, 0.35, -0.9],
    objectPositionMobile: [0.35, 0.25, -1.5],
    objectScale: 0.96,
    objectRotation: [2.75, 5.0, 0.2],
    distort: 0.2,
    accentDark: "#2dd4bf",
    accentLight: "#0f766e",
    wireframeOpacity: 0.32,
  },
  contact: {
    cameraPosition: [0, 0.05, 5.2],
    cameraPositionMobile: [0, 0.05, 6.4],
    cameraLookAt: [0, 0, 0],
    objectPosition: [0, -0.1, -0.75],
    objectPositionMobile: [0, -0.15, -1.35],
    objectScale: 1.24,
    objectRotation: [3.2, 6.0, 0],
    distort: 0.3,
    accentDark: "#34d399",
    accentLight: "#047857",
    wireframeOpacity: 0.28,
  },
};

export interface InterpolatedPose {
  cameraPosition: [number, number, number];
  cameraLookAt: [number, number, number];
  objectPosition: [number, number, number];
  objectScale: number;
  objectRotation: [number, number, number];
  distort: number;
  accentHex: string;
  wireframeOpacity: number;
}

function lerpNumber(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [
    lerpNumber(a[0], b[0], t),
    lerpNumber(a[1], b[1], t),
    lerpNumber(a[2], b[2], t),
  ];
}

/**
 * Menginterpolasi pose scene secara halus berdasarkan posisi section kontinu (0..6).
 */
export function getInterpolatedPose(
  sectionFloat: number,
  isMobile: boolean,
  isDark: boolean
): InterpolatedPose {
  const maxIndex = SECTION_ORDER.length - 1;
  const clamped = Math.max(0, Math.min(maxIndex, sectionFloat));
  const indexA = Math.floor(clamped);
  const indexB = Math.min(maxIndex, indexA + 1);
  const localT = clamped - indexA;
  // Smoothstep agar transisi masuk/keluar section terasa organik
  const smoothT = localT * localT * (3 - 2 * localT);

  const poseA = SECTION_POSES[SECTION_ORDER[indexA]];
  const poseB = SECTION_POSES[SECTION_ORDER[indexB]];

  const camA = isMobile ? poseA.cameraPositionMobile : poseA.cameraPosition;
  const camB = isMobile ? poseB.cameraPositionMobile : poseB.cameraPosition;
  const objA = isMobile ? poseA.objectPositionMobile : poseA.objectPosition;
  const objB = isMobile ? poseB.objectPositionMobile : poseB.objectPosition;

  const activePoseForColor = smoothT < 0.5 ? poseA : poseB;

  return {
    cameraPosition: lerpVec3(camA, camB, smoothT),
    cameraLookAt: lerpVec3(poseA.cameraLookAt, poseB.cameraLookAt, smoothT),
    objectPosition: lerpVec3(objA, objB, smoothT),
    objectScale: lerpNumber(poseA.objectScale, poseB.objectScale, smoothT),
    objectRotation: lerpVec3(
      poseA.objectRotation,
      poseB.objectRotation,
      smoothT
    ),
    distort: lerpNumber(poseA.distort, poseB.distort, smoothT),
    accentHex: isDark
      ? activePoseForColor.accentDark
      : activePoseForColor.accentLight,
    wireframeOpacity: lerpNumber(
      poseA.wireframeOpacity,
      poseB.wireframeOpacity,
      smoothT
    ),
  };
}