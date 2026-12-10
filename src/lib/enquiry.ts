export type Enquiry = { name: string; phone: string; email: string; comment: string };

/**
 * TODO: connect to your backend / CRM / email service.
 * Set NEXT_PUBLIC_ENQUIRY_ENDPOINT to a URL that accepts a JSON POST.
 * Until then NOTHING IS SENT: the form only simulates success.
 */
export async function submitEnquiry(data: Enquiry): Promise<void> {
  const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 700));
    return;
  }
  const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  if (!res.ok) throw new Error("Enquiry failed");
}
