import { ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Thank You | Happy Homes",
  robots: { index: false, follow: false },
};

const messages: Record<string, string> = {
  brochure: "Your brochure is downloading. Our team will also be in touch with you shortly.",
  "view-project": "Thank you for your interest. Our team will share the project details with you shortly.",
  enquiry: "We have received your details. Our team will contact you shortly.",
};

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const message = messages[type ?? ""] ?? messages.enquiry;

  return (
    <main className="grid min-h-svh place-items-center bg-gradient-to-br from-brick-dark via-brick-dark to-brick px-5 py-16 text-white">
      <div className="flex w-full max-w-xl flex-col items-center text-center">
        <Image src={images.logo.src} width={images.logo.width} height={images.logo.height} alt={images.logo.alt} priority className="h-24 w-auto md:h-28" />

        <span className="mt-10 grid size-16 place-items-center rounded-full border border-gold/60 bg-gold/15 text-gold">
          <Check size={32} />
        </span>

        <h1 className="mt-6 text-4xl font-extrabold md:text-6xl">
          Thank <span className="text-gold">You!</span>
        </h1>
        <span className="mt-5 block h-px w-14 bg-gold" aria-hidden="true" />
        <p className="mt-5 max-w-md text-base leading-relaxed text-white/80 md:text-lg">{message}</p>

        <Link
          href="/"
          className="mt-10 flex items-center gap-2 bg-gradient-to-r from-gold to-[#f7c04a] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_22px_rgba(238,159,32,0.35)] transition hover:brightness-110"
        >
          Back to Home <ArrowUpRight size={18} />
        </Link>
      </div>
    </main>
  );
}