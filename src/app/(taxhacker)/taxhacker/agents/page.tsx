import type { Metadata } from "next";
import { AgentsIndexView } from "@/taxhacker/views/agents";

export const metadata: Metadata = { title: "Agents" };

export default function AgentsPage() {
  return <AgentsIndexView />;
}
