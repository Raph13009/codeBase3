import { freshRun } from "@/taxhacker/data/agents";
import { llmAvailable } from "@/taxhacker/data/bootstrap";
import type { AgentId } from "@/taxhacker/data/types";

export const dynamic = "force-dynamic";

const AGENTS: AgentId[] = ["hacker", "inspector", "cfo"];

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { agent?: string };
  const agent = AGENTS.includes(body.agent as AgentId) ? (body.agent as AgentId) : "hacker";
  const mode = llmAvailable() ? "llm" : "mock";

  if (mode === "llm") {
    const key = process.env.OPENAI_API_KEY;
    if (key) {
      try {
        const seeded = freshRun(agent, "llm");
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            authorization: `Bearer ${key}`,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            model: process.env.TAXHACKER_LLM_MODEL || "gpt-4o-mini",
            temperature: 0.2,
            response_format: { type: "json_object" },
            messages: [
              {
                role: "system",
                content:
                  "You are TaxHacker. Return JSON {headline, findings:[{id,title,summary,legalBasis,estimatedImpactEur,confidence,risk,status,evidence,nextAction,notTaxAdvice:true}]}. Legal optimisation only. Never suggest fraud, concealment, or fake documents.",
              },
              {
                role: "user",
                content: `Rewrite this ${agent} run for Nordlys SAS as JSON, keep amounts and citations: ${JSON.stringify(seeded)}`,
              },
            ],
          }),
        });
        if (res.ok) {
          const payload = (await res.json()) as { choices?: { message?: { content?: string } }[] };
          const parsed = JSON.parse(payload.choices?.[0]?.message?.content || "{}") as Partial<typeof seeded>;
          return Response.json({
            ...seeded,
            headline: parsed.headline || seeded.headline,
            findings: parsed.findings || seeded.findings,
            mode: "llm",
          });
        }
      } catch {
        /* fall through to mock */
      }
    }
  }

  await new Promise((r) => setTimeout(r, 420));
  return Response.json(freshRun(agent, "mock"));
}
