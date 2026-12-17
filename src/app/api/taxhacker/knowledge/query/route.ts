import { knowledge, searchKnowledge } from "@/taxhacker/data/knowledge";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { query?: string };
  const query = (body.query || "").trim();
  const hits = searchKnowledge(query, knowledge);
  return Response.json({
    mode: "mock-rag",
    query,
    hits: hits.map((h) => ({
      chunk: h.chunk,
      score: Number(h.score.toFixed(2)),
    })),
  });
}
