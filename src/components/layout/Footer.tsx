import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { contact, socials } from "@/data/content";
import { images } from "@/data/images";
import { mainNav } from "@/data/navigation";
import SocialIcon from "./SocialIcon";

// Section links from the navbar (working), then the design's pages that don't exist yet (plain text).
const footerLinks = [
  ...mainNav.filter((i) => i.label !== "Contact details"),
];

export default function Footer() {
  const items = [
    { Icon: Mail, value: contact.email, scheme: "mailto:" },
    ...contact.phones.map((phone) => ({ Icon: Phone, value: phone, scheme: "tel:" })),
  ].filter((i) => i.value);

  return (
    <footer id="contact" className="bg-brick px-5 py-14 text-white md:px-[5.5vw] md:py-20">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <ScrollReveal>
          <Image src={images.logo.src} width={images.logo.width} height={images.logo.height} alt={images.logo.alt} className="h-28 w-auto" />
          <p className="mt-8 text-2xl font-extrabold md:text-4xl">Building Trust. Shaping Futures</p>
          <ul className="mt-6 flex flex-col gap-4 text-sm uppercase text-white/75 md:flex-row md:flex-wrap md:gap-x-16">
            {items.map(({ Icon, value, scheme }, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="grid size-6 place-items-center rounded bg-gradient-to-br from-amber-200 to-amber-600 text-ink">
                  <Icon size={14} />
                </span>
                <a href={`${scheme}${value!.replaceAll(" ", "")}`}>{value}</a>
              </li>
            ))}
          </ul>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="text-lg">Follow us</p>
          <ul className="mt-3 flex gap-5">
            {Object.entries(socials).map(([name, url]) => (
              <li key={name}>
                {url ? (
                  <a href={url} aria-label={name} target="_blank" rel="noreferrer" className="hover:text-gold">
                    <SocialIcon name={name} />
                  </a>
                ) : (
                  <span role="img" aria-label={name}>
                    <SocialIcon name={name} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
      <div className="mt-12 flex flex-col gap-5 border-t border-white/20 pt-6 text-sm text-white/70 md:flex-row md:justify-between">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {footerLinks.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <a href={href} className="transition hover:text-white">
                    {label}
                  </a>
                ) : (
                  label
                )}
              </li>
            ))}
          </ul>
        </nav>
        <p>© {new Date().getFullYear()} Happy Homes. All rights reserved.</p>
      </div>
    </footer>
  );
}