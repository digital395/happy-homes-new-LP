import nodemailer from "nodemailer";

const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

type Lead = Record<string, string>;

/* ---------- Debug logging (disabled) ----------
   To debug, uncomment this block, then uncomment every line marked "// LOG" below.

const DEBUG = true;
const log = (...args: unknown[]) => {
  if (DEBUG) console.log(...args);
};

async function logReply(name: string, res: Response) {
  const raw = await res.text().catch(() => "");
  let body: unknown = raw;
  try {
    body = JSON.parse(raw);
  } catch {
    // not JSON, keep the raw text
  }
  log(
    `\n========== [lead] ${name} RESPONSE ==========\n` +
      `status : ${res.status} ${res.statusText}\n` +
      `ok     : ${res.ok}\n` +
      `body   : ${typeof body === "string" ? body.slice(0, 300) || "(empty)" : "\n" + JSON.stringify(body, null, 2)}\n` +
      "=========================================\n",
  );
  return body;
}
*/

/** A stuck destination is cancelled after this long, so the visitor is never kept waiting. */
const TIMEOUT_MS = 8000;

/** Lead notification recipients. Override with EMAIL_TO (comma separated) in .env.local. */
const DEFAULT_EMAIL_TO = "antony@happyhomes.org.in, clientservicing@blackcoffeebrands.co.in";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** 1) CRM webhook. */
async function forwardToCrm(lead: Lead) {
  const url = process.env.CRM_ENDPOINT;
  if (!url) {
    // log("[lead] CRM_ENDPOINT is not set, skipped CRM."); // LOG
    return;
  }

  // A readable summary for CRMs that show a single notes/message field.
  const message = [
    lead.project && `Project: ${lead.project}`,
    lead.location && `Location: ${lead.location}`,
    lead.plotSize && `Plot size: ${lead.plotSize}`,
    lead.comment && `Comment: ${lead.comment}`,
    `Source: ${lead.source}`,
    lead.pageUrl && `Page: ${lead.pageUrl}`,
  ]
    .filter(Boolean)
    .join(" | ");

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.CRM_API_KEY ? { Authorization: `Bearer ${process.env.CRM_API_KEY}` } : {}),
    },
    body: JSON.stringify({ ...lead, message }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  // await logReply("CRM", res); // LOG
  if (!res.ok) throw new Error(`CRM responded ${res.status}`);
}

/** 2) Client's Google Sheet webhook. Sends exactly the five fields they asked for. */
async function forwardToGoogle(lead: Lead) {
  const url = process.env.GOOGLE_WEBHOOK_URL;
  if (!url) {
    // log("[lead] GOOGLE_WEBHOOK_URL is not set, skipped Google Sheet."); // LOG
    return;
  }

  const payload = {
    name: lead.name,
    phone: lead.phone,
    email: lead.email,
    plot_size: lead.plotSize, // exact name required by the sheet
    location: lead.location,
  };
  // log("[lead] sending to Google Sheet:", JSON.stringify(payload)); // LOG

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    redirect: "follow", // Apps Script answers with a redirect
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  // await logReply("GOOGLE SHEET", res); // LOG
  if (!res.ok) throw new Error(`Google webhook responded ${res.status}`);
}

/** 3) Notification email (Gmail SMTP). Credentials come from EMAIL_USER / EMAIL_PASS in .env.local. */
async function sendEmail(lead: Lead) {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS?.replace(/\s/g, ""); // Google shows app passwords with spaces
  if (!user || !pass) {
    // log("[lead] EMAIL_USER / EMAIL_PASS not set, skipped email."); // LOG
    return;
  }

  const to = (process.env.EMAIL_TO ?? DEFAULT_EMAIL_TO)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const when = new Date(lead.submittedAt || Date.now()).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const rows: [string, string][] = [
    ["Time (IST)", when],
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Location", lead.location],
    ["Plot size", lead.plotSize],
    ["Project", lead.project],
    ["Source", lead.source],
    ["Comment", lead.comment],
    ["Page", lead.pageUrl],
  ];

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: TIMEOUT_MS,
    greetingTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS + 2000,
  });

  // log(`[lead] sending email to: ${to.join(", ")}`); // LOG
  const info = await transporter.sendMail({
    from: `"Happy Homes Website" <${user}>`,
    to,
    replyTo: lead.email || undefined,
    subject: `New lead: ${lead.name}${lead.project ? ` - ${lead.project}` : ""}`,
    text: rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n"),
    html:
      `<h3 style="margin:0 0 12px">New Happy Homes lead</h3>` +
      `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">` +
      rows.map(([k, v]) => `<tr><td style="border:1px solid #ddd"><b>${k}</b></td><td style="border:1px solid #ddd">${esc(v || "-")}</td></tr>`).join("") +
      `</table>`,
  });

  // LOG
  // log(
  //   "\n========== [lead] EMAIL RESPONSE ==========\n" +
  //     `messageId: ${info.messageId}\n` +
  //     `accepted : ${info.accepted.join(", ") || "(none)"}\n` +
  //     `rejected : ${info.rejected.join(", ") || "(none)"}\n` +
  //     `response : ${info.response}\n` +
  //     "===========================================\n",
  // );
  if (info.accepted.length === 0) throw new Error("Email was rejected for every recipient");
}

/** Runs one destination (timing logs are disabled). */
async function track(name: string, job: () => Promise<void>) {
  // const started = Date.now(); // LOG
  try {
    await job();
    // log(`[lead] ${name}: done in ${Date.now() - started}ms`); // LOG
  } catch (err) {
    // log(`[lead] ${name}: FAILED after ${Date.now() - started}ms`); // LOG
    throw err;
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const lead: Lead = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 30),
    email: clean(body.email, 160),
    comment: clean(body.comment, 1000),
    source: clean(body.source, 40),
    project: clean(body.project, 80),
    location: clean(body.location, 80),
    plotSize: clean(body.plotSize, 40),
    pageUrl: clean(body.pageUrl, 300),
    submittedAt: clean(body.submittedAt, 40),
  };
  if (!lead.name || !lead.phone || !lead.email) return Response.json({ ok: false }, { status: 422 });

  // log("\n[lead] NEW LEAD:", JSON.stringify(lead)); // LOG

  // CRM, Google Sheet and email run at the same time. One failing never blocks the others.
  const targets = ["CRM", "Google Sheet", "Email"];
  const results = await Promise.allSettled([
    track("CRM", () => forwardToCrm(lead)),
    track("Google Sheet", () => forwardToGoogle(lead)),
    track("Email", () => sendEmail(lead)),
  ]);

  // Real failures are always reported (this is console.error, not debug logging).
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[lead] ${targets[i]} FAILED:`, r.reason);
  });
  // log("[lead] SUMMARY:", targets.map((t, i) => `${t}=${results[i].status === "fulfilled" ? "OK" : "FAILED"}`).join("  ")); // LOG

  // The visitor sees success if the lead reached at least one place.
  if (results.every((r) => r.status === "rejected")) return Response.json({ ok: false }, { status: 502 });
  return Response.json({ ok: true });
}
