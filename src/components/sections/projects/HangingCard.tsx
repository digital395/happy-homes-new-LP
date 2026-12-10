"use client";

import { useInView } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { images } from "@/data/images";

// React Bits Lanyard (WebGL), loaded only in the browser.
const Lanyard = dynamic(() => import("@/components/react-bits/Lanyard"), { ssr: false });

/** How much of the round card's width the logo may fill (a square inside a circle can't exceed ~0.70). */
const LOGO_FILL = 0.66;

function hasWebGL() {
  const gl = document.createElement("canvas").getContext("webgl2");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return Boolean(gl);
}

/** Draws the logo centred on a white square with padding, so a circular card never clips it. */
function useFramedLogo(src: string, enabled: boolean) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    const im = new window.Image();
    im.crossOrigin = "anonymous";
    im.onload = () => {
      if (!live) return;
      const S = 1024;
      const canvas = document.createElement("canvas");
      canvas.width = S;
      canvas.height = S;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, S, S);
      const k = Math.min((S * LOGO_FILL) / im.width, (S * LOGO_FILL) / im.height);
      const w = im.width * k;
      const h = im.height * k;
      ctx.drawImage(im, (S - w) / 2, (S - h) / 2, w, h);
      setUrl(canvas.toDataURL("image/png"));
    };
    im.src = src;
    return () => {
      live = false;
    };
  }, [src, enabled]);
  return url;
}

/**
 * The project's arch image is always rendered (blurred, square-topped) as the background.
 * Once the card is near the viewport, the project's round logo hangs in front of it.
 * `index`: 0 Prime Estate, 1 Prime Meadows, 2 Prime Garden.
 */
export default function HangingCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { margin: "250px 0px", once: true });
  const webgl = useMemo(() => near && hasWebGL(), [near]);
  const logo = images.hangingLogos[index];
  const arch = images.arches[index];
  const framed = useFramedLogo(logo.src, webgl);

  return (
    <div ref={ref} className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:h-[460px]">
      <div data-media-img className="absolute inset-0">
        <Image
          src={arch.src}
          alt={project.image.alt}
          fill
          quality={90}
          sizes="(max-width: 767px) 92vw, 33vw"
          className="scale-110 object-cover blur-[2px]"
        />
        {/* soft tint so the round logo card stands out */}
        <div className="absolute inset-0 bg-black/15" />
      </div>
      {webgl && framed ? (
        <div className="absolute inset-0 touch-pan-y" aria-hidden="true">
          <Lanyard
            frontImage={framed}
            backImage={framed}
            imageFit="contain"
            cardColor="#ffffff"
            orientation="round"
            finish="glossy"
            cornerRadius={0.5}
            size={0.62}
            anchor="center"
            strapLength={0.3}
            strapColor="#5a1315"
            strapWidth={0.65}
            metal="gold"
            gravity={1}
            damping={0.6}
            elasticity={0.4}
            breeze={0.25}
            interactive
            intro
          />
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="size-40 rounded-full bg-white object-contain p-5 shadow-xl md:size-52"
          />
        </div>
      )}
    </div>
  );
}
