import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import ScrollReveal from "@/components/animations/ScrollReveal";
import TextReveal from "@/components/animations/TextReveal";
import { investContent } from "@/data/content";
import { images } from "@/data/images";
import LeadButton from "../leads/LeadsButton";

export default function WhyInvestSection() {
  const photo = images.investSingle;

  return (
    <section id="about" className="relative isolate overflow-hidden bg-mist lg:aspect-[1816/778]">
      {/* Desktop: the single image fills the section. It is shifted left by ~5% to cancel the white strip
          built into the left edge of the image file, so the photo touches the screen edge. */}
      <div className="absolute inset-y-0 -left-[5.1%] -z-10 hidden w-[105.1%] lg:block">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="105vw"
          quality={90}
          className="object-cover object-left-bottom"
        />
      </div>

      <TextReveal lead="Happy Homes" mark="in Trichy" className="px-5 pt-12 text-center md:pt-16" />

      {/* Mobile / tablet: the image sits between the "Happy Homes in Trichy" heading and the text below. */}
      <ScrollReveal y={40} className="mt-6 lg:hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="105vw"
          quality={90}
          className="-ml-[5.1%] h-auto w-[105.1%] max-w-none"
        />
      </ScrollReveal>

      <div className="grid gap-8 lg:grid-cols-[48%_1fr] lg:gap-[1vw]">
        {/* Empty column on desktop so the text sits beside the family, not over them */}
        <div className="hidden lg:block" />

        <div className="px-5 pb-12 pt-6 md:px-10 lg:py-12 lg:pl-0 lg:pr-[5.5vw]">
          <ScrollReveal>
            <h3 className="max-w-[12em] text-[clamp(2rem,3.6vw,3.8rem)] font-semibold capitalize leading-[1.05] text-charcoal">{investContent.heading}</h3>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="mt-6 text-sm capitalize leading-loose md:text-[clamp(0.85rem,1vw,1.05rem)] md:leading-[2]">{investContent.body}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.24} className="mt-8 flex justify-end">
            <LeadButton
              request={{ source: "explore-more", title: "Explore More", intent: "enquiry" }}
              className="flex items-center gap-2 bg-slate px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-ink"
            >
              Explore More <ArrowUpRight size={18} />
            </LeadButton>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
