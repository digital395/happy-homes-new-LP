"use client";

import { MotionConfig } from "motion/react";
import { RESPECT_REDUCED_MOTION } from "@/lib/animations";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion={RESPECT_REDUCED_MOTION ? "user" : "never"}>{children}</MotionConfig>;
}
