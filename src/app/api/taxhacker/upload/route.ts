import type { DocumentRecord } from "@/taxhacker/data/types";

export const dynamic = "force-dynamic";

function summariseCsv(text: string) {
  const lines = text.split(/\r?\n/).filter(Boolean);
  const header = lines[0] || "";
  const rows = Math.max(0, lines.length - 1);
  return `CSV · ${rows} rows · columns: ${header.split(",").slice(0, 8).join(", ")}`;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    name?: string;
    size?: number;
    type?: string;
    text?: string;
  };
  const name = (body.name || "upload.bin").slice(0, 180);
  const lower = name.toLowerCase();
  const text = body.text || "";
  const blocked = /\.(exe|dll|sh|bat|cmd|msi|apk)$/i.test(lower) || text.startsWith("MZ");
  if (blocked) {
    return Response.json({ error: "This file type is not accepted. Use CSV, PDF, JSON, XML, Markdown, or text." }, { status: 400 });
  }
  let notes = `Stored in this browser session only (${Math.round((body.size || 0) / 1024)} KB).`;
  if (lower.endsWith(".csv") && text) notes = summariseCsv(text);
  else if (text.trim()) notes = `First words: ${text.slice(0, 160).replace(/\s+/g, " ")}`;

  const doc: DocumentRecord = {
    id: `doc-up-${Date.now()}`,
    name,
    kind: "upload",
    source: "File upload",
    receivedAt: new Date().toISOString(),
    pages: 1,
    status: "indexed",
    notes,
  };
  return Response.json(doc);
}
