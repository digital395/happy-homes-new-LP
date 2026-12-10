const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** TODO: the ONLY place the CRM is called. Adjust the URL, headers and body to your CRM's format. */
async function forwardToCrm(lead: Record<string, string>) {
  const url = process.env.CRM_ENDPOINT;
  if (!url) {
    console.log("[lead] CRM_ENDPOINT is not set, lead was NOT forwarded:", lead);
    return;
  }
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.CRM_API_KEY ? { Authorization: `Bearer ${process.env.CRM_API_KEY}` } : {}),
    },
    body: JSON.stringify(lead),
  });
  if (!res.ok) throw new Error(`CRM responded ${res.status}`);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const lead = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 30),
    email: clean(body.email, 160),
    comment: clean(body.comment, 1000),
    source: clean(body.source, 40),
    project: clean(body.project, 80),
    pageUrl: clean(body.pageUrl, 300),
    submittedAt: clean(body.submittedAt, 40),
    location: clean(body.location, 80),
    plotSize: clean(body.plotSize, 40),
  };
  if (!lead.name || !lead.phone || !lead.email) return Response.json({ ok: false }, { status: 422 });

  try {
    await forwardToCrm(lead);
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}