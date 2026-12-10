"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { images } from "@/data/images";
import { mainNav } from "@/data/navigation";
import { EASE } from "@/lib/animations";
import { useHeroRevealed } from "@/lib/heroReveal";
import { useLead } from "@/components/leads/LeadProvider";


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const revealed = useHeroRevealed();
  const close = () => setOpen(false);
  // inside the component, near the other hooks:
  const { openLead } = useLead();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = mainNav.map(({ label, href }, i) => (
    <li key={label}>
      <a
        href={href ?? "#"}
        onClick={close}
        className={`block whitespace-nowrap py-2 transition hover:text-brick ${i === 0 ? "font-semibold text-brick-dark" : "text-[#555]"}`}
      >
        {label}
      </a>
    </li>
  ));

  return (
    <motion.header
      initial={false}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
      transition={{ duration: 1.4, ease: EASE }}
      inert={!revealed}
      className="fixed inset-x-0 top-0 z-50"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className={`bg-bar transition-shadow duration-300 ${scrolled ? "shadow-lg" : ""}`}>
        <nav
          aria-label="Main"
          className="relative mx-auto flex h-16 items-center justify-end gap-4 px-5 md:h-[clamp(80px,5.6vw,112px)] md:pl-[5.4vw] md:pr-[5.5vw] lg:justify-end"
        >
          {/* Logo tab hangs below the bar at the top of the page, then shrinks to the bar height on scroll. */}
          <a
            href="#home"
            className={`absolute left-5 top-0 z-10 grid place-items-center bg-brick-dark transition-all duration-300 md:left-[5.4vw] ${
              scrolled
                ? "size-16 md:size-[clamp(80px,5.6vw,112px)]"
                : "size-[84px] md:size-[clamp(136px,9.4vw,184px)]"
            }`}
            aria-label="Happy Homes home"
          >
            <Image
              src={images.logo.src}
              width={images.logo.width}
              height={images.logo.height}
              alt=""
              priority
              className={`w-auto transition-all duration-300 ${
                scrolled
                  ? "h-[44px] md:h-[clamp(54px,3.9vw,78px)]"
                  : "h-[60px] md:h-[clamp(88px,6.2vw,120px)]"
              }`}
            />
          </a>

          <ul className="hidden items-center gap-[1.8vw] text-[clamp(13px,0.9vw,16px)] lg:flex">{links}</ul>

          <div className="flex items-center gap-3 lg:ml-[3.4vw]">
            <button
              type="button"
              onClick={() => openLead({ source: "contact-us", title: "Contact Us", intent: "enquiry" })}
              className="bg-brick-dark px-5 py-3 text-xs font-medium uppercase tracking-wide text-gold transition hover:bg-brick md:px-[1.9vw] md:py-[0.9vw] md:text-[clamp(12px,0.85vw,15px)] lg:py-[0.85vw]"
            >
              Contact Us
            </button>
            <button
              type="button"
              className="bg-brick-dark p-3 text-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute inset-x-0 top-full bg-bar px-5 pb-5 pl-[116px] font-medium shadow-xl lg:hidden"
          >
            {links}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}