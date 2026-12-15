import type { Metadata } from "next";
import { KnowledgeView } from "@/taxhacker/views/knowledge";

export const metadata: Metadata = { title: "Knowledge" };

export default function KnowledgePage() {
  return <KnowledgeView />;
}
