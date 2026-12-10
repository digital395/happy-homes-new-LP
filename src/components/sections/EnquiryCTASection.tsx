"use client";

import { ArrowUpRight } from "lucide-react";
import * as m from "motion/react-client";
import Image from "next/image";
import LeadButton from "@/components/leads/LeadsButton";
import { images } from "@/data/images";
import { EASE } from "@/lib/animations";

const lines = ["Let's Find", "Right Plot for You"];

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function EnquiryCTASection() {
  return (
    <section className="relative overflow-hidden bg-white text-white">
      {/* One composite image: family on the left, blurred background, transparent top band. */}
      <m.div initial={{ scale: 1.08, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }}>
        <Image src={images.ctaImage.src} width={images.ctaImage.width} height={images.ctaImage.height} alt={images.ctaImage.alt} sizes="100vw" className="block h-auto w-full" />
      </m.div>

      {/* Panel sits over the right of the image on desktop; stacks below it on smaller screens. */}
      <m.div
        className="flex min-h-[320px] flex-col justify-center bg-brick px-5 py-14 md:px-10 lg:absolute lg:bottom-0 lg:left-[45%] lg:right-0 lg:top-[17%] lg:min-h-0 lg:rounded-tl-[56px] lg:bg-brick/85 lg:py-0"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ staggerChildren: 0.15 }}
      >
        <h2 className="text-[clamp(2.1rem,4.6vw,4.6rem)] font-extrabold leading-[1.2]">
          {lines.map((line) => (
            <m.span key={line} variants={item} className="block">
              {line}
            </m.span>
          ))}
        </h2>
        <m.p variants={item} className="mt-5 text-base md:text-xl">
          Let&apos;s Find the Right Plot for You
        </m.p>
        <m.div variants={item} className="mt-10 flex lg:justify-end lg:pr-[3vw]">
          <LeadButton
            request={{ source: "enquiry-cta", title: "Connect with our team", intent: "enquiry" }}
            className="flex items-center gap-2 bg-gradient-to-r from-gold to-[#f7c04a] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:brightness-110"
          >
            Connect with our team <ArrowUpRight size={18} />
          </LeadButton>
        </m.div>
      </m.div>
    </section>
  );
}
