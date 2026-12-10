import Image from "next/image";
import Marquee from "@/components/animations/Marquee";
import ScrollReveal from "@/components/animations/ScrollReveal";
import TextReveal from "@/components/animations/TextReveal";
import { benefitsLeft, benefitsRight, chooseHeading, chooseIntro, marqueeText, type Benefit } from "@/data/content";
import { images } from "@/data/images";

// Icon files live in public/images/why-choose/ and are named exactly like the benefit title,
// e.g. "Trusted Experience.svg". Spaces are encoded so the URL is valid.
const iconSrc = (title: string) => `/images/why-choose/${encodeURIComponent(title)}.svg`;

function Column({ items, from, className }: { items: Benefit[]; from: number; className: string }) {
  return (
    <ul className={`space-y-8 lg:space-y-14 ${className}`}>
      {items.map((b, i) => (
        <li key={b.title}>
          <ScrollReveal x={from} y={0} delay={i * 0.15} className="flex items-start gap-3">
            {/* SVGs are served as-is (no optimisation needed). */}
            <Image src={iconSrc(b.title)} alt="" width={56} height={56} unoptimized className="size-11 shrink-0 xl:size-14" />
            <div className="capitalize">
              <h3 className="text-base font-semibold xl:text-lg">{b.title}</h3>
              <p className="mt-1 text-xs leading-relaxed xl:text-sm">{b.text}</p>
            </div>
          </ScrollReveal>
        </li>
      ))}
    </ul>
  );
}

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="overflow-hidden bg-white py-16 md:py-24">
      <div className="px-5 md:px-[5.5vw]">
        <TextReveal lead={chooseHeading.lead} mark={chooseHeading.mark} className="text-center" />
        <p className="mt-4 text-sm capitalize leading-loose md:text-[clamp(0.875rem,1.3vw,1.3rem)]">{chooseIntro}</p>
      </div>

      <div className="relative mt-10">
        <div className="relative z-10 grid gap-8 px-5 sm:grid-cols-2 md:px-[5.5vw] lg:grid-cols-[1fr_42%_1fr] lg:gap-4">
          <Column items={benefitsLeft} from={-60} className="order-2 lg:order-1" />
          <ScrollReveal scale={0.85} y={0} className="order-1 self-end sm:col-span-2 lg:order-2 lg:col-span-1">
            <Image src={images.chooseFamily.src} width={images.chooseFamily.width} height={images.chooseFamily.height} alt={images.chooseFamily.alt} sizes="(max-width: 1023px) 90vw, 42vw" className="mx-auto h-auto w-full max-w-xl lg:max-w-none" />
          </ScrollReveal>
          <Column items={benefitsRight} from={60} className="order-3" />
        </div>
        <div className="mt-10 flex items-center rounded-[40px] bg-brick py-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-[9.5vw] lg:rounded-[64px] lg:py-0">
          <Marquee text={marqueeText} className="w-full text-[clamp(3.5rem,8vw,9.5rem)] text-white/20" />
        </div>
      </div>
    </section>
  );
}