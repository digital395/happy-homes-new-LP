"use client";

import * as m from "motion/react-client";
import { EASE } from "@/lib/animations";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
  scale?: number;
};

export default function ScrollReveal({ children, className, delay = 0, x = 0, y = 28, scale = 1 }: Props) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, x, y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </m.div>
  );
}
