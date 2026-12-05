/**
 * POST /api/lead: e-mails a form submission (contact page, home, commercial pages) through Resend.
 * Sent in addition to FormSubmit, which keeps writing to the agency mailbox. Needs RESEND_API_KEY (Vercel env);
 * LEAD_NOTIFY_TO overrides the recipient. Answers 500 when Resend is not configured, so the missing key is visible.
 */
const TO = process.env.LEAD_NOTIFY_TO || "raphaellevy027@gmail.com";
const FROM = process.env.LEAD_NOTIFY_FROM || "BoostAI Consulting <leads@boostaiconsulting.com>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELDS = 30;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Header values must stay on one line
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

const LABELS: Record<string, string> = {
  demande: "Demande",
  offre_choisie: "Offre choisie",
  autodiagnostic: "Auto-diagnostic",
  name: "Nom",
  email: "Email",
  company: "Structure",
  phone: "Téléphone",
  sector: "Secteur",
  size: "Taille",
  users: "Utilisateurs de l'IA",
  data: "Sensibilité des documents",
  hardware: "Matériel",
  timing: "Échéance",
  usages: "Usages",
  projet: "Projet",
  budget: "Budget",
  message: "Message",
  page: "Page",
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { subject?: string; fields?: Record<string, unknown>; honey?: string } | null;
  if (!body?.fields || typeof body.fields !== "object") return Response.json({ error: "Bad request" }, { status: 400 });
  // Honeypot: pretend it worked
  if (body.honey) return Response.json({ ok: true });

  const entries = Object.entries(body.fields)
    .filter(([, v]) => typeof v === "string" && v.trim())
    .slice(0, MAX_FIELDS)
    .map(([k, v]) => [k.slice(0, 40), String(v).slice(0, 4000)] as const);
  const email = entries.find(([k]) => k === "email")?.[1] ?? "";
  if (!EMAIL_RE.test(email)) return Response.json({ error: "Invalid email" }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY missing: lead e-mail not sent");
    return Response.json({ error: "Not configured" }, { status: 500 });
  }

  const label = (k: string) => LABELS[k] ?? k;
  const subject = oneLine(String(body.subject || "Nouveau message depuis le site")).slice(0, 200);
  const rows = entries
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;white-space:nowrap;vertical-align:top">${esc(label(k))}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#0b1028;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");
  const html = `<div style="font-family:system-ui,sans-serif;max-width:640px"><h2 style="color:#0b1028;margin:0 0 12px">${esc(subject)}</h2><table style="border-collapse:collapse;width:100%;font-size:14px">${rows}</table><p style="color:#94a3b8;font-size:12px;margin-top:16px">Envoyé depuis boostaiconsulting.com. Répondre à cet email écrit directement au prospect.</p></div>`;
  const text = entries.map(([k, v]) => `${label(k)} : ${v}`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [TO], reply_to: email, subject, html, text }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "Send failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
