"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

type Props = { children: React.ReactNode; className?: string; amount?: number };

/** GSAP ScrollTrigger parallax. The child is oversized by `amount`% top and bottom so no gap shows. */
export default function Parallax({ children, className = "", amount = 12 }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner.current,
        { yPercent: -amount },
        { yPercent: amount, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }, wrap);
    return () => ctx.revert();
  }, [amount]);

  return (
    <div ref={wrap} className={`absolute inset-0 overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-x-0" style={{ top: `-${amount}%`, bottom: `-${amount}%` }}>
        {children}
      </div>
    </div>
  );
}
