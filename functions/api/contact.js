/**
 * Cloudflare Pages Function — handles POST /api/contact for the static site.
 *
 * Deployed automatically by Cloudflare Pages from the /functions directory.
 * Sends the contact message via Resend when configured; otherwise returns 503
 * so the front-end falls back to the "Send an Email" (mailto) button.
 *
 * Configure these in the Cloudflare Pages dashboard → Settings → Environment
 * variables (Production & Preview):
 *   RESEND_API_KEY      (secret)
 *   CONTACT_FROM_EMAIL  e.g. hello@your-verified-domain.com
 *   CONTACT_TO_EMAIL    7edgetechnologies@gmail.com
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SITE_NAME = "7edge Apps";
const DEFAULT_TO = "7edgetechnologies@gmail.com";
const MAX_BODY = 16 * 1024;
// The form is only used on the real domain. *.pages.dev copies skip the domain's firewall rules.
const ALLOWED_HOSTS = new Set(["sevenedge.app", "localhost", "127.0.0.1"]);

/** One line of plain text: no control characters or line breaks, limited length. */
const line = (v, max) =>
  String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  // Browsers always send Origin on a POST, so this only stops other sites and simple scripts.
  if (!ALLOWED_HOSTS.has(url.hostname) || request.headers.get("Origin") !== url.origin) {
    return json({ ok: false, message: "Forbidden." }, 403);
  }
  if (!(request.headers.get("Content-Type") ?? "").toLowerCase().startsWith("application/json")) {
    return json({ ok: false, message: "Invalid request." }, 415);
  }
  if (Number(request.headers.get("Content-Length") ?? 0) > MAX_BODY) {
    return json({ ok: false, message: "Message is too long." }, 413);
  }

  let data;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return json({ ok: false, message: "Message is too long." }, 413);
    data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("not an object");
  } catch {
    return json({ ok: false, message: "Invalid request." }, 400);
  }

  // Honeypot — accept silently without sending.
  if (data.company && String(data.company).trim() !== "") {
    return json({ ok: true });
  }

  const name = line(data.name, 100);
  const email = String(data.email ?? "").trim();
  const message = String(data.message ?? "").trim();
  const service = line(data.service ?? "Not specified", 80);
  const isHire = data.kind === "hire";
  const budget = line(data.budget, 40);
  const timeline = line(data.timeline, 40);
  const link = line(data.link, 300);

  const errors = {};
  if (name.length < 2) errors.name = "Name is required.";
  if (email.length > 254 || !EMAIL_RE.test(email)) errors.email = "A valid email is required.";
  if (message.length < 10) errors.message = "Message is too short.";
  if (Object.keys(errors).length > 0) return json({ ok: false, errors }, 422);

  const apiKey = env.RESEND_API_KEY;
  const fromEmail = env.CONTACT_FROM_EMAIL;
  const toEmail = env.CONTACT_TO_EMAIL || DEFAULT_TO;

  // Not configured → tell the client to use the mailto fallback.
  if (!apiKey || !fromEmail) {
    return json({ ok: false, reason: "not_configured" }, 503);
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `${SITE_NAME} <${fromEmail}>`,
        to: [toEmail],
        reply_to: email,
        subject: isHire
          ? `Hire request: ${service}${budget ? ` (${budget})` : ""}`
          : `New project inquiry: ${service}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `${isHire ? "Project type" : "Service"}: ${service}`,
          budget ? `Budget: ${budget}` : null,
          timeline ? `Timeline: ${timeline}` : null,
          link ? `Link: ${link}` : null,
          "",
          message.slice(0, 5000),
        ]
          .filter((l) => l !== null)
          .join("\n"),
      }),
    });

    if (!res.ok) {
      return json({ ok: false, message: "Email service error." }, 502);
    }
    return json({ ok: true });
  } catch {
    return json({ ok: false, message: "Unexpected error sending message." }, 500);
  }
}
