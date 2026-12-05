/**
 * Sends the form fields to /api/lead (e-mail through Resend). Called next to the FormSubmit POST, never awaited by
 * the form: a failure here must not turn a delivered request into an error message for the visitor.
 * Keys starting with "_" (FormSubmit options) are left out; the honeypot is passed apart.
 */
export function notifyLead(data: FormData) {
  const fields: Record<string, string> = {};
  data.forEach((value, key) => {
    if (!key.startsWith("_") && typeof value === "string") fields[key] = value;
  });
  void fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject: data.get("_subject"), fields, honey: data.get("_honey") }),
    keepalive: true,
  }).catch(() => undefined);
}
