/**
 * Form endpoint for the site.
 *
 * Works with zero configuration: submissions are accepted and logged.
 * To actually deliver mail, set these in Vercel → Project → Settings → Environment Variables:
 *
 *   RESEND_API_KEY    re_...            (https://resend.com)
 *   CONTACT_TO_EMAIL  info@globalwomenrising.org
 *   RESEND_FROM       Global Women Rising <hello@globalwomenrising.org>   (optional)
 */

export const config = { runtime: "nodejs" };

type Kind = "contact" | "get-involved" | "newsletter" | "job-application";

interface Payload {
  kind?: Kind;
  name?: string;
  email?: string;
  subject?: string;
  interest?: string;
  message?: string;
  role?: string;
  phone?: string;
  /** Honeypot: bots fill it, humans never see it. */
  website?: string;
}

const LABELS: Record<Kind, string> = {
  contact: "Contact form",
  "get-involved": "Get involved",
  newsletter: "Newsletter signup",
  "job-application": "Job application",
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

async function sendWithResend(subject: string, html: string, replyTo?: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return false;

  const from = process.env.RESEND_FROM ?? "Global Women Rising <onboarding@resend.dev>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!response.ok) {
    console.error("Resend error", response.status, await response.text());
    return false;
  }
  return true;
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body: Payload;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body ?? {});
  } catch {
    return res.status(400).json({ ok: false, error: "Invalid request body" });
  }

  // Honeypot: accept silently so bots do not retry.
  if (body.website) return res.status(200).json({ ok: true, delivered: false });

  const kind: Kind = body.kind && body.kind in LABELS ? body.kind : "contact";
  const email = (body.email ?? "").trim();
  const name = (body.name ?? "").trim();

  if (!isEmail(email)) {
    return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
  }
  if (kind !== "newsletter" && !(body.message ?? "").trim()) {
    return res.status(400).json({ ok: false, error: "Please tell us a little more." });
  }

  const rows: Array<[string, string]> = [
    ["Form", LABELS[kind]],
    ["Name", name || "—"],
    ["Email", email],
    ["Subject", body.subject || body.interest || body.role || "—"],
    ["Phone", body.phone || "—"],
    ["Message", body.message || "—"],
  ];

  const html = `<div style="font-family:Inter,Arial,sans-serif;color:#0b3d4b">
    <h2 style="font-family:Georgia,serif;font-weight:400">${LABELS[kind]}</h2>
    <table cellpadding="8" style="border-collapse:collapse;font-size:14px">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="vertical-align:top;color:#6b7c82">${escapeHtml(label)}</td><td style="white-space:pre-wrap">${escapeHtml(
              String(value),
            )}</td></tr>`,
        )
        .join("")}
    </table>
  </div>`;

  const subject = `${LABELS[kind]} — ${name || email}`;

  let delivered = false;
  try {
    delivered = await sendWithResend(subject, html, email);
  } catch (error) {
    console.error("Mail delivery failed", error);
  }

  if (!delivered) {
    console.log("[form]", JSON.stringify({ kind, name, email, subject: body.subject ?? body.interest, message: body.message }));
  }

  return res.status(200).json({ ok: true, delivered });
}
