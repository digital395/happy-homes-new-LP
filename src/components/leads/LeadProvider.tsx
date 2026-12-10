"use client";

import { AnimatePresence, motion } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Project } from "@/data/projects";
import { EASE } from "@/lib/animations";
import type { LeadSource } from "@/lib/crm";
import LeadFormCard from "./LeadFormCard";
import { enquiryLocations, enquiryPlotSizes } from "@/data/content";

export type LeadRequest = {
  source: LeadSource;
  /** Popup heading, e.g. "Download Brochure". */
  title: string;
  project?: Project;
  /** brochure: download the PDF after submit. view-project: open the project page. enquiry: just thank the user. */
  intent?: "brochure" | "view-project" | "enquiry";
};

type LeadContextValue = { openLead: (request: LeadRequest) => void };
const LeadContext = createContext<LeadContextValue>({ openLead: () => {} });

/** Call openLead({...}) from any button to show the popup form. */
export const useLead = () => useContext(LeadContext);

/** Starts the brochure download or opens the project page. Returns false if that file/page isn't set yet. */
function deliver({ project, intent }: LeadRequest) {
  const url = intent === "brochure" ? project?.brochureUrl : intent === "view-project" ? project?.projectUrl : null;
  if (!url) return false;
  const a = document.createElement("a");
  a.href = url;
  if (intent === "brochure") {
    a.download = url.split("/").pop() ?? "brochure.pdf";
  } else {
    a.target = "_blank";
    a.rel = "noopener";
  }
  document.body.appendChild(a);
  a.click();
  a.remove();
  return true;
}

function thanks(intent: LeadRequest["intent"], delivered: boolean) {
  if (delivered) return intent === "brochure" ? "Thank you! Your brochure is downloading." : "Thank you! Opening the project page.";
  return intent === "enquiry" || !intent ? "Thank you! Our team will contact you shortly." : "Thank you! Our team will share the details with you shortly.";
}

export default function LeadProvider({ children }: { children: React.ReactNode }) {
  const [request, setRequest] = useState<LeadRequest | null>(null);
  const [count, setCount] = useState(0); // new key per opening, so the form always starts empty

  const openLead = useCallback((r: LeadRequest) => {
    setCount((n) => n + 1);
    setRequest(r);
  }, []);
  const close = useCallback(() => setRequest(null), []);
  const value = useMemo(() => ({ openLead }), [openLead]);

  // Lock page scroll and close on Escape while the popup is open.
  useEffect(() => {
    if (!request) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [request, close]);

  const intent = request?.intent ?? "enquiry";
  const submitLabel = intent === "brochure" ? "Download Now" : intent === "view-project" ? "Continue" : "Submit";

  return (
    <LeadContext value={value}>
      {children}
      <AnimatePresence>
        {request && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={request.title}
              className="w-full max-w-md shadow-2xl"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <LeadFormCard
                key={count}
                twoStep
                defaults={{
                  location: enquiryLocations.find((l) => request.project?.location.startsWith(l)),
                  plotSize: enquiryPlotSizes.find((s) => s === request.project?.size),
                }}
                eyebrow={request.project?.name}
                titleLead={request.title}
                subtitle="Share your details and our property experts will get back to you shortly."
                submitLabel={submitLabel}
                source={request.source}
                project={request.project?.name}
                onClose={close}
                thankYouType={request.intent ?? "enquiry"}
                onSuccess={() => {
                  deliver(request);
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LeadContext>
  );
}
