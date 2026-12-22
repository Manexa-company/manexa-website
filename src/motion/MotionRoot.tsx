"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Loads the animation engine (GSAP + ScrollTrigger + Lenis) after the page is interactive,
 * as a separate chunk. Pages are complete without it. Re-runs and cleans up on page change.
 */
export function MotionRoot() {
  const pathname = usePathname();
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    import("./engine").then((m) => {
      if (!cancelled) cleanup = m.start();
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [pathname]);
  return null;
}
