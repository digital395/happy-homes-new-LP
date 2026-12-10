"use client";

import { useLead, type LeadRequest } from "./LeadProvider";

export default function LeadButton({ request, className, children }: { request: LeadRequest; className?: string; children: React.ReactNode }) {
  const { openLead } = useLead();
  return (
    <button type="button" onClick={() => openLead(request)} className={className}>
      {children}
    </button>
  );
}