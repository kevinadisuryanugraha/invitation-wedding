export type PerformanceTier = "high" | "mid" | "reduced";

export function detectPerformanceTier(): PerformanceTier {
  if (typeof window === "undefined") return "mid";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) return "reduced";

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  if (nav.connection?.saveData) return "reduced";
  if (
    typeof nav.deviceMemory === "number" &&
    nav.deviceMemory <= 3
  ) {
    return "mid";
  }

  let hasWebGL = false;
  try {
    const canvas = document.createElement("canvas");
    hasWebGL = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    hasWebGL = false;
  }

  if (!hasWebGL) return "mid";
  if (
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 4
  ) {
    // ≤4 core (mayoritas HP menengah): jalur ringan — tanpa WebGL penuh layar.
    return "mid";
  }

  return "high";
}
