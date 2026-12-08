import { SECTION_ORDER, type SectionId } from "@/lib/scenePoses";

export interface SceneRuntimeState {
  /** Progress scroll halaman keseluruhan (0..1) */
  scrollProgress: number;
  /** Posisi section kontinu (0 = hero, 1 = about, ..., 6 = contact) */
  sectionFloat: number;
  /** ID section yang sedang aktif di tengah viewport */
  activeSection: SectionId;
  /** Koordinat pointer ternormalisasi dari window (-1..1) */
  pointer: { x: number; y: number };
  /** Apakah pointer/sentuhan sedang aktif */
  isPointerActive: boolean;
  /** Status kesiapan scene 3D (atau fallback WebGL) untuk membuka Preloader */
  sceneReady: boolean;
  /** Tema aktif untuk sinkronisasi warna scene 3D */
  isDark: boolean;
}

/**
 * Mutable singleton store: dibaca langsung di dalam useFrame Three.js
 * tanpa memicu React re-render per frame.
 */
export const sceneState: SceneRuntimeState = {
  scrollProgress: 0,
  sectionFloat: 0,
  activeSection: "hero",
  pointer: { x: 0, y: 0 },
  isPointerActive: false,
  sceneReady: false,
  isDark: true,
};

type ReadyListener = (ready: boolean) => void;
const readyListeners = new Set<ReadyListener>();

export function markSceneReady(): void {
  if (sceneState.sceneReady) return;
  sceneState.sceneReady = true;
  readyListeners.forEach((listener) => listener(true));
}

export function subscribeSceneReady(listener: ReadyListener): () => void {
  readyListeners.add(listener);
  if (sceneState.sceneReady) {
    listener(true);
  }
  return () => {
    readyListeners.delete(listener);
  };
}

export function setSceneTheme(isDark: boolean): void {
  sceneState.isDark = isDark;
}

export function setScenePointer(x: number, y: number, active: boolean): void {
  sceneState.pointer.x = Math.max(-1, Math.min(1, x));
  sceneState.pointer.y = Math.max(-1, Math.min(1, y));
  sceneState.isPointerActive = active;
}

/**
 * Menghitung scrollProgress (0..1) dan sectionFloat (0..6) langsung dari posisi DOM
 * sehingga pose 3D selalu presisi di ukuran layar mobile maupun desktop.
 */
export function updateSceneScrollFromDOM(explicitScrollY?: number): void {
  if (typeof window === "undefined") return;

  const scrollY =
    typeof explicitScrollY === "number" ? explicitScrollY : window.scrollY;
  const docHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  sceneState.scrollProgress =
    docHeight > 0 ? Math.max(0, Math.min(1, scrollY / docHeight)) : 0;

  // Titik referensi berada di 38% tinggi viewport dari atas
  const probeY = scrollY + window.innerHeight * 0.38;

  const tops: number[] = [];
  for (const id of SECTION_ORDER) {
    const el = document.getElementById(id);
    tops.push(el ? el.offsetTop : 0);
  }

  let currentIdx = 0;
  for (let i = 0; i < tops.length; i += 1) {
    if (probeY >= tops[i]) {
      currentIdx = i;
    } else {
      break;
    }
  }

  const nextIdx = Math.min(tops.length - 1, currentIdx + 1);
  const startTop = tops[currentIdx];
  const endTop =
    nextIdx === currentIdx
      ? document.documentElement.scrollHeight
      : tops[nextIdx];
  const span = Math.max(1, endTop - startTop);
  const localFraction =
    nextIdx === currentIdx
      ? 0
      : Math.max(0, Math.min(1, (probeY - startTop) / span));

  sceneState.sectionFloat = currentIdx + localFraction;
  sceneState.activeSection = SECTION_ORDER[currentIdx];
}