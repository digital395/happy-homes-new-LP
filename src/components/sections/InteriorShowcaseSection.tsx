"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLead } from "@/components/leads/LeadProvider";
import { gallery } from "@/data/gallery";
import { EASE } from "@/lib/animations";

const AUTOPLAY_MS = 5000;

export default function InteriorShowcaseSection() {
  const { openLead } = useLead();
  const [active, setActive] = useState(0);
  const paused = useRef(false);

  const go = useCallback((dir: 1 | -1) => setActive((i) => (i + dir + gallery.length) % gallery.length), []);

  // Autoplay; pauses while the pointer or keyboard focus is inside the section.
  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current) setActive((i) => (i + 1) % gallery.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, []);

  const item = gallery[active];
  const arrow =
    "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-brick md:size-12";

  return (
    <section
      id="lifestyle"
      aria-label="Lifestyle and infrastructure gallery"
      className="grid overflow-hidden bg-brick lg:h-[min(36rem,82svh)] lg:grid-cols-2"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      {/* Left: image slider */}
      <div id="gallery" className="relative aspect-[4/3] overflow-hidden bg-ink lg:aspect-auto lg:h-full">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={item.image}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              quality={90}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={item.title}
            className="absolute bottom-6 left-6 z-[6] max-w-[80%] text-2xl font-medium text-white md:bottom-8 md:left-8 md:text-4xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {item.title}
          </motion.p>
        </AnimatePresence>

        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${arrow} left-4 md:left-6`}>
          <ChevronLeft size={22} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${arrow} right-4 md:right-6`}>
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Right: heading, amenity list, button */}
      <div className="flex flex-col justify-center overflow-hidden bg-gradient-to-br from-brick to-brick-dark px-6 py-12 text-white md:px-12 lg:items-end lg:px-[4vw] lg:py-6">
        <div className="w-full lg:max-w-[34rem]">
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="text-[clamp(1.6rem,2.6vw,2.8rem)] font-light uppercase leading-[1.2] tracking-[0.12em] lg:text-right"
          >
            Lifestyle &amp; Infrastructure Gallery
          </motion.h2>

          <ul className="mt-8 space-y-0 lg:mt-6">
            {gallery.map((g, i) => {
              const on = i === active;
              return (
                <li key={g.title}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={on}
                    className={`relative py-1.5 text-left text-[12px] uppercase tracking-[0.2em] transition-colors md:text-[13px] ${
                      on ? "font-bold text-white" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {g.title}
                    {on && <motion.span layoutId="gallery-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-gold" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex lg:justify-end">
            <button
              type="button"
              onClick={() => openLead({ source: "enquiry-cta", title: "Enquire Now", intent: "enquiry" })}
              className="flex items-center gap-2 bg-gradient-to-r from-gold to-[#f7c04a] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:brightness-110"
            >
              Enquire Now <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
