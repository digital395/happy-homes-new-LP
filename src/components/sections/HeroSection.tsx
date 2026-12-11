"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import Parallax from "@/components/animations/Parallax";
import { heroVideo } from "@/data/images";
import { EASE, HERO_EASE, useMediaQuery } from "@/lib/animations";
import { HERO_REVEAL_AT, HERO_TEXT_EXIT_AT, revealHero, useHeroRevealed } from "@/lib/heroReveal";
import EnquiryForm from "./EnquiryForm";

const useMounted = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

export default function HeroSection() {
  const mounted = useMounted();
  const phone = useMediaQuery("(max-width: 767px)");
  const revealed = useHeroRevealed();
  const [exiting, setExiting] = useState(false); // headline 1 leaves a little before the reveal
  const [formOpen, setFormOpen] = useState(true); // phones only: form open or collapsed to the floating icon
  const [still, setStill] = useState(false); // desktop: the hanging card stops swaying while it is being used
  const [playingSrc, setPlayingSrc] = useState(""); // which video file has started playing
  const source = phone ? heroVideo.mobile : heroVideo.desktop;
  const playing = playingSrc === source.src;
  const hideHeadline = exiting || revealed;

  // Safety net: if the video cannot play (blocked autoplay, data saver, slow network),
  // still hide headline 1 and reveal the navbar, form and second headline shortly after the intended moments.
  useEffect(() => {
    const a = setTimeout(() => setExiting(true), (HERO_TEXT_EXIT_AT + 1.5) * 1000);
    const b = setTimeout(revealHero, (HERO_REVEAL_AT + 1.5) * 1000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  const textPos = { top: phone ? "30%" : "52%", left: phone ? "1.25rem" : "5.5vw" };
  const formState = !revealed ? "hidden" : phone && !formOpen ? "closed" : "open";

  return (
    <section id="home" className="relative h-svh min-h-[600px] overflow-hidden bg-ink lg:min-h-[680px]">
      {/* The video covers the whole first screen. No poster image: the section stays dark until the video plays, then it fades in. */}
      <motion.div className="absolute inset-0" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.9, ease: HERO_EASE }}>
        <Parallax amount={5}>
          {mounted && (
            <video
              key={source.src}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
              autoPlay
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              onPlaying={() => setPlayingSrc(source.src)}
              onTimeUpdate={(e) => {
                const t = e.currentTarget.currentTime;
                if (t >= HERO_TEXT_EXIT_AT) setExiting(true);
                if (t >= HERO_REVEAL_AT) revealHero();
              }}
            >
              <source src={source.src} type={heroVideo.type} />
            </video>
          )}
        </Parallax>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-black/25" />

      {/* Headline 1: centred while the video plays, lifts and fades out a little before the navbar and form appear. */}
      <motion.h1
        initial={{ opacity: 0, y: 24, left: "50%", x: "-50%", top: "50%" }}
        animate={{ opacity: hideHeadline ? 0 : 1, y: hideHeadline ? "-58%" : "-50%", left: "50%", x: "-50%", top: "50%" }}
        transition={{
          opacity: { duration: hideHeadline ? 0.8 : 1.2, delay: hideHeadline ? 0 : 0.9 },
          y: { duration: hideHeadline ? 0.9 : 1.4, ease: EASE },
        }}
        className="pointer-events-none absolute z-10 w-max max-w-[calc(100vw-2.5rem)] text-[clamp(1.5rem,5vw,4.75rem)] font-extrabold uppercase leading-[1.1] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.35)] text-center md:text-[clamp(2rem,4vw,5.5rem)]"
      >
        Premium Villa Plots
        <br />
        in Trichy
      </motion.h1>

      {/* Headline 2: appears together with the navbar and form, in the left-centre spot. */}
      <motion.p
        aria-hidden={!revealed}
        initial={false}
        animate={revealed ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
        transition={{ duration: 1.2, ease: EASE, delay: revealed ? 0.4 : 0 }}
        style={{ ...textPos, y: "-50%" }}
        className="pointer-events-none absolute z-10 w-max max-w-[calc(100vw-2.5rem)] text-[clamp(1.5rem,3.6vw,3.75rem)] font-extrabold leading-[1.15] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.35)] text-left"
      >
        Your Dream Home Begins
        <br />
        with the Right Plot
      </motion.p>

      {phone ? (
        <>
          {/* PHONE: a normal card at the bottom. It can be closed into a floating icon (bottom right). */}
          <motion.div
            initial={false}
            animate={formState === "open" ? { opacity: 1, x: 0, scale: 1 } : formState === "hidden" ? { opacity: 0, x: 60, scale: 1 } : { opacity: 0, x: 0, scale: 0.12 }}
            transition={{ duration: formState === "hidden" ? 1.4 : 0.55, ease: EASE }}
            style={{ transformOrigin: "100% 100%" }}
            inert={formState !== "open"}
            className="absolute inset-x-4 bottom-4 z-10 max-h-[calc(100svh-6.5rem)] overflow-y-auto rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
          >
            <EnquiryForm onClose={() => setFormOpen(false)} />
          </motion.div>

          <motion.button
            type="button"
            onClick={() => setFormOpen(true)}
            aria-label="Open enquiry form"
            initial={false}
            animate={formState === "closed" ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
            transition={{ duration: 0.45, ease: EASE, delay: formState === "closed" ? 0.2 : 0 }}
            inert={formState !== "closed"}
            className="absolute bottom-5 right-5 z-10 grid size-14 place-items-center rounded-full bg-brick text-white shadow-xl"
          >
            <MessageCircle size={24} />
          </motion.button>
        </>
      ) : (
        /* DESKTOP / TABLET: the form hangs from the navbar on a lanyard strap. It drops in with the navbar. */
        <motion.div
          initial={false}
          animate={revealed ? { y: 0, opacity: 1 } : { y: "-105%", opacity: 0 }}
          transition={revealed ? { type: "spring", stiffness: 70, damping: 11, delay: 0.5 } : { duration: 0.5 }}
          inert={!revealed}
          className="absolute right-[5.5vw] top-0 z-10 flex w-[min(32vw,380px)] min-w-[310px] flex-col items-center"
        >
          <motion.div
            style={{ transformOrigin: "50% 0%" }}
            animate={still ? { rotate: 0 } : { rotate: [-0.9, 0.9, -0.9] }}
            transition={still ? { type: "spring", stiffness: 120, damping: 14 } : { duration: 7, ease: "easeInOut", repeat: Infinity }}
            onPointerEnter={() => setStill(true)}
            onPointerLeave={() => setStill(false)}
            onFocus={() => setStill(true)}
            onBlur={() => setStill(false)}
            className="flex w-full flex-col items-center"
          >
            {/* Strap: runs up behind the navbar, so it looks attached to it. */}
            <div
              aria-hidden="true"
              className="h-[calc(clamp(80px,5.6vw,112px)+2rem)] w-12 shrink-0 bg-brick-dark shadow-[inset_0_0_0_2px_rgba(238,159,32,0.55)] [background-image:repeating-linear-gradient(135deg,transparent_0_6px,rgba(255,255,255,0.07)_6px_12px)]"
            />
            {/* Metal clip */}
            <div aria-hidden="true" className="relative z-10 -mb-3 grid h-10 w-12 place-items-center rounded-md bg-gradient-to-b from-[#f7d27a] via-gold to-[#b9760f] shadow-md ring-1 ring-black/20">
              <span className="h-2 w-6 rounded-full bg-black/45" />
            </div>
            {/* The card */}
            <div className="max-h-[calc(100svh-clamp(80px,5.6vw,112px)-6.5rem)] w-full overflow-y-auto rounded-2xl shadow-[0_28px_60px_rgba(0,0,0,0.4)]">
              <EnquiryForm />
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
