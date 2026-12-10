import { useSyncExternalStore } from "react";

/** Hero video entrance: an ease-in curve. Change here to restyle it. */
export const HERO_EASE = "easeIn" as const;
export const EASE = [0.22, 1, 0.36, 1] as const;
// Set to true to switch animations off for visitors whose OS requests reduced motion.
// Left false because Windows "Show animations: off" reports reduced motion and hid every animation.
export const RESPECT_REDUCED_MOTION = false;
export const MOTION_OK = RESPECT_REDUCED_MOTION ? "(prefers-reduced-motion: no-preference)" : "all";

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
