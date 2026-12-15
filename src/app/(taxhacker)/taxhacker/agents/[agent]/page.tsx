import type { Metadata } from "next";
import { AgentStudioView } from "@/taxhacker/views/agents";

export const metadata: Metadata = { title: "Agent studio" };

export function generateStaticParams() {
  return [{ agent: "hacker" }, { agent: "inspector" }, { agent: "cfo" }];
}

export default function AgentPage() {
  return <AgentStudioView />;
}
