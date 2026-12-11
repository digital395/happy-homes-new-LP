"use client";

import { ArrowRight, ChevronLeft, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { consentText, enquiryLocations, enquiryPlotSizes, enquiryQuestions } from "@/data/content";
import { EASE } from "@/lib/animations";
import { submitLead, type LeadSource } from "@/lib/crm";

type Props = {
  /** Small gold line above the title, e.g. the project name. */
  eyebrow?: string;
  titleLead: string;
  /** Second title line, shown in gold. */
  titleMark?: string;
  subtitle?: string;
  submitLabel: string;
  source: LeadSource;
  project?: string;
  /** Two steps: location and plot size first, then the details form. */
  twoStep?: boolean;
  /** Pre-selected answers for step 1. */
  defaults?: { location?: string; plotSize?: string };
  /** Tighter spacing, and the subtitle is hidden on phones (used in the hero). */
  compact?: boolean;
  onClose?: () => void;
  /** Show the close button on phones only (the hero form on desktop has none). */
  closeMobileOnly?: boolean;
  /** Picks the message on the thank-you page. */
  thankYouType?: "enquiry" | "brochure" | "view-project";
  /** Runs right after a successful submit, before the redirect (e.g. start the brochure download). */
  onSuccess?: () => void;
};

const label = "mb-1 block text-[11px] font-bold uppercase tracking-[0.18em] text-brick-dark";
const input =
  "w-full border-0 border-b border-[#d9d9d9] bg-transparent px-0 py-2 text-[16px] text-ink placeholder:text-[#aaa] transition-colors focus:border-brick focus:outline-none md:text-sm";
const goldButton =
  "mx-auto block w-full bg-gradient-to-r from-gold to-[#f7c04a] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_22px_rgba(238,159,32,0.35)] transition hover:brightness-110 disabled:bg-none disabled:bg-[#f6dba5] disabled:text-[#a0827a] disabled:shadow-none md:w-auto md:min-w-64";

/** Keeps digits only, drops a pasted/autofilled +91 (or leading 0) prefix, and limits the number to 10 digits. */
function cleanPhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d.slice(0, 10);
}

function Choices({ question, options, value, onChange }: { question: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label={question}>
      <p className="text-sm font-semibold text-ink md:text-[15px]">{question}</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o)}
              className={`border px-3.5 py-2 text-xs font-medium transition ${on ? "border-brick bg-brick text-white" : "border-[#d9d9d9] text-charcoal hover:border-brick hover:text-brick"}`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function LeadFormCard({
  eyebrow,
  titleLead,
  titleMark,
  subtitle,
  submitLabel,
  source,
  project,
  twoStep,
  defaults,
  compact,
  onClose,
  closeMobileOnly,
  thankYouType = "enquiry",
  onSuccess,
}: Props) {
  const id = useId();
  const router = useRouter();
  const [step, setStep] = useState<"prefs" | "details">(twoStep ? "prefs" : "details");
  const [location, setLocation] = useState(defaults?.location ?? "");
  const [plotSize, setPlotSize] = useState(defaults?.plotSize ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const prefsReady = Boolean(location && plotSize);
  const phoneOk = /^[6-9]\d{9}$/.test(phone); // 10-digit Indian mobile number
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  const ready = name.trim().length > 1 && phoneOk && emailOk;
  const busy = status === "sending" || status === "sent"; // "sent" = redirecting to the thank-you page
  const canSubmit = ready && agree && !busy;
  const buttonText = busy ? "Please wait…" : !ready ? "Please fill name, phone & email" : !agree ? "Please accept the consent" : submitLabel;
  const pad = compact ? "px-5 py-4 md:px-7 md:py-6" : "px-6 py-6 md:px-8 md:py-7";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus("sending");
    try {
      await submitLead({
        name: name.trim(),
        phone,
        email: email.trim(),
        source,
        project,
        ...(twoStep ? { location, plotSize } : {}),
      });
      setStatus("sent");
      onSuccess?.();
      router.push(`/thank-you?type=${thankYouType}`);
    } catch {
      setStatus("error");
    }
  }

  const slide = { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -24 }, transition: { duration: 0.3, ease: EASE } };

  return (
    <div className="overflow-hidden rounded-2xl bg-white">
      {/* Header band: the close button lives here, so it can never cover a field. */}
      <div className={`relative bg-gradient-to-br from-brick-dark via-brick-dark to-brick pr-16 text-white ${compact ? "px-5 py-4 md:px-7 md:py-6" : "px-6 py-6 md:px-8 md:py-7"}`}>
        {eyebrow && <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>}
        <h3 className={`font-semibold leading-tight ${compact ? "text-lg md:text-2xl" : "text-xl md:text-2xl"}`}>
          {titleLead}
          {titleMark && (
            <>
              <br />
              <span className="text-gold">{titleMark}</span>
            </>
          )}
        </h3>
        {subtitle && <p className={`mt-2 max-w-[28ch] text-[13px] leading-relaxed text-white/70 md:max-w-none ${compact ? "hidden md:block" : ""}`}>{subtitle}</p>}
        <span className="mt-3 block h-px w-12 bg-gold" aria-hidden="true" />
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-white/30 text-white/80 transition hover:border-gold hover:text-gold ${closeMobileOnly ? "md:hidden" : ""}`}
          >
            <X size={18} />
          </button>
        )}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {step === "prefs" ? (
          <motion.div key="prefs" {...slide} className={pad}>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-brick">Step 1 of 2</p>
            <div className="space-y-6">
              <Choices question={enquiryQuestions.location} options={enquiryLocations} value={location} onChange={setLocation} />
              <Choices question={enquiryQuestions.size} options={enquiryPlotSizes} value={plotSize} onChange={setPlotSize} />
            </div>
            <button type="button" disabled={!prefsReady} onClick={() => setStep("details")} className={`${goldButton} mt-7 flex items-center justify-center gap-2`}>
              {prefsReady ? (
                <>
                  Next <ArrowRight size={16} />
                </>
              ) : (
                "Please choose location & size"
              )}
            </button>
          </motion.div>
        ) : (
          <motion.form key="details" {...slide} onSubmit={onSubmit} className={pad} aria-label="Enquiry form">
            {twoStep && (
              <div className="mb-4 flex items-center justify-between gap-3">
                <button type="button" onClick={() => setStep("prefs")} className="flex items-center gap-1 text-xs font-semibold text-brick transition hover:text-brick-dark">
                  <ChevronLeft size={16} /> Back
                </button>
                <p className="text-right text-[11px] font-bold uppercase tracking-[0.18em] text-brick">Step 2 of 2</p>
              </div>
            )}
            {twoStep && (
              <p className="mb-4 text-[12px] text-charcoal/80">
                {location} · {plotSize}
              </p>
            )}

            <div className="grid grid-cols-2 gap-x-5 gap-y-3">
              <div>
                <label htmlFor={`${id}-name`} className={label}>
                  Name <span className="text-red-600">*</span>
                </label>
                <input id={`${id}-name`} className={input} value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Your Name" autoComplete="name" required />
              </div>
              <div>
                <label htmlFor={`${id}-phone`} className={label}>
                  Phone <span className="text-red-600">*</span>
                </label>
                <input
                  id={`${id}-phone`}
                  className={input}
                  value={phone}
                  onChange={(e) => setPhone(cleanPhone(e.target.value))}
                  type="tel"
                  inputMode="numeric"
                  placeholder="10-digit mobile"
                  autoComplete="tel-national"
                  aria-invalid={phone.length === 10 && !phoneOk}
                  required
                />
                {phone.length === 10 && !phoneOk && <p className="mt-1 text-[11px] text-red-600">Mobile numbers start with 6, 7, 8 or 9</p>}
              </div>
              <div className="col-span-2">
                <label htmlFor={`${id}-email`} className={label}>
                  Email <span className="text-red-600">*</span>
                </label>
                <input id={`${id}-email`} className={input} value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Your Email" autoComplete="email" required />
              </div>
            </div>

            <label className="mt-4 flex items-start gap-2 text-[10px] leading-snug text-charcoal md:text-[11px]">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 size-3.5 shrink-0 accent-brick" />
              {consentText}
            </label>

            <button type="submit" disabled={!canSubmit} className={`${goldButton} mt-5`}>
              {buttonText}
            </button>

            <p role="status" className="mt-3 min-h-4 text-center text-[11px] text-charcoal/70">
              {status === "error" ? <span className="text-red-700">Something went wrong. Please try again.</span> : "Your information is safe with us. We'll never share your details."}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
