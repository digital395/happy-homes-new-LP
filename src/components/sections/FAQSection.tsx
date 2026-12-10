"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import TextReveal from "@/components/animations/TextReveal";
import { faqs } from "@/data/faq";
import { EASE } from "@/lib/animations";

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="grid gap-8 bg-white px-5 py-16 md:px-[5.5vw] md:py-24 lg:grid-cols-[1fr_minmax(0,47vw)]">
      <ScrollReveal>
        <TextReveal lead="Our" mark="FAQ" />
      </ScrollReveal>

      <ul className="lg:pt-14">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <li key={faq.question} className="border-b border-line last:border-b-0">
              <ScrollReveal delay={i * 0.06} y={20}>
                <h3>
                  <button type="button" id={`faq-q${i}`} aria-expanded={isOpen} aria-controls={`faq-a${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full cursor-pointer items-center justify-between gap-5 py-6 text-left text-base font-semibold md:py-8 md:text-[clamp(1.05rem,1.45vw,1.45rem)]">
                    {faq.question}
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line">
                      {/* Arrow turns from → to ↗ when open. */}
                      <motion.span className="block" animate={{ rotate: isOpen ? -45 : 0 }} transition={{ duration: 0.35, ease: EASE }} aria-hidden="true">
                        <ArrowRight size={18} />
                      </motion.span>
                    </span>
                  </button>
                </h3>
                <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`}>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                        <p className="max-w-[44em] pb-7 text-sm leading-relaxed text-charcoal">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
