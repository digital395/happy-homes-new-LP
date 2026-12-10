"use client";

import { ArrowRight, Building2, MapPin, Ruler } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { useEffect, useRef } from "react";
import TextReveal from "@/components/animations/TextReveal";
import { useLead } from "@/components/leads/LeadProvider";
import { projects, type Project } from "@/data/projects";
import { EASE } from "@/lib/animations";
import { gsap } from "@/lib/gsap";
import HangingCard from "./projects/HangingCard";

const grid: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.18 } } };
const card: Variants = {
  hidden: { opacity: 0, y: 70, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE } },
};
const fact: Variants = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { openLead } = useLead();

  return (
    <motion.article
      variants={card}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group flex flex-col bg-white p-3 shadow-[0_2px_14px_rgba(0,0,0,0.12)] transition-shadow duration-500 hover:shadow-[0_22px_40px_rgba(122,26,21,0.22)]"
    >
      <div data-media>
        <HangingCard project={project} index={index} />
      </div>

      <motion.div variants={grid} className="flex flex-1 flex-col px-1 pb-2 pt-5">
        <motion.h3 variants={fact} className="text-xl font-semibold text-brick">
          {project.name}
        </motion.h3>
        <ul className="mt-3 space-y-2 text-[13px] text-charcoal">
          <motion.li variants={fact} className="flex items-center gap-2">
            <MapPin size={15} className="text-brick" aria-hidden="true" /> {project.location}
          </motion.li>
          <motion.li variants={fact} className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-2">
              <Building2 size={15} className="text-brick" aria-hidden="true" /> {project.highlight}
            </span>
            <span className="flex items-center gap-2">
              <Ruler size={15} className="text-brick" aria-hidden="true" /> {project.size}
            </span>
          </motion.li>
        </ul>
        <motion.div variants={fact} className="mt-auto grid grid-cols-2 gap-3 pt-6">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => openLead({ source: "view-project", title: "View Project", project, intent: "view-project" })}
            className="group/b flex items-center justify-center gap-1.5 border border-brick bg-brick px-3 py-3 text-[11px] font-semibold uppercase tracking-wide text-white transition hover:border-ink hover:bg-ink"
          >
            View Project <ArrowRight size={14} className="transition-transform group-hover/b:translate-x-1" />
          </motion.button>
          {project.brochureUrl && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => openLead({ source: "brochure", title: "Download Brochure", project, intent: "brochure" })}
              className="flex items-center justify-center border border-brick px-3 py-3 text-[11px] font-semibold uppercase tracking-wide text-brick transition hover:bg-brick hover:text-white"
            >
              Download Brochure
            </motion.button>
          )}
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const root = useRef<HTMLElement>(null);

  // GSAP ScrollTrigger: each card's media is unveiled bottom-to-top while the backdrop photo settles from a zoom.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-media]").forEach((media, i) => {
        gsap
          .timeline({ scrollTrigger: { trigger: media, start: "top 88%", toggleActions: "play none none none" }, delay: i * 0.05 })
          .fromTo(media, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.out" })
          .fromTo(media.querySelector("[data-media-img]"), { scale: 1.45 }, { scale: 1, duration: 1.6, ease: "power3.out" }, 0);
      });
      gsap.fromTo("[data-underline]", { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: "[data-underline]", start: "top 92%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={root} className="bg-white px-5 py-16 md:px-[5.5vw] md:py-24">
      <TextReveal lead="Find Your Perfect Plot" mark="in Trichy" className="text-center" />
      <div data-underline className="mx-auto mt-5 h-0.5 w-24 origin-center bg-brick" />

      <motion.div variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="mx-auto mt-10 grid max-w-7xl gap-6 md:mt-14 md:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </motion.div>
    </section>
  );
}