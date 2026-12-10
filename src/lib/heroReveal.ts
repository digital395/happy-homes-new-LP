"use client";

import { useSyncExternalStore } from "react";

/** Seconds into the hero video at which the navbar and form fade in. */
export const HERO_REVEAL_AT = 5;
export const HERO_TEXT_EXIT_AT = 3.5;

let revealed = false;
const listeners = new Set<() => void>();

/** Called by the hero video; one-way (once revealed it stays revealed). */
export function revealHero() {
  if (revealed) return;
  revealed = true;
  listeners.forEach((l) => l());
}

export function useHeroRevealed() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => revealed,
    () => false,
  );
}
