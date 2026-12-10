export type LeadSource = "hero-form" | "brochure" | "view-project" | "contact-us" | "explore-more" | "enquiry-cta";

export type Lead = {
  name: string;
  phone: string;
  email?: string;
  comment?: string;
  source: LeadSource;
  /** Project name, when the lead comes from a project card. */
  project?: string;
  /** Answers from step 1 of the two-step form. */
  location?: string;
  plotSize?: string;
};

/** The one function every form calls. Throws if the request fails. */
export async function submitLead(lead: Lead): Promise<void> {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, pageUrl: window.location.href, submittedAt: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error("Lead submission failed");
}