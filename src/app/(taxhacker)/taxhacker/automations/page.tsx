import type { Metadata } from "next";
import { AutomationsView } from "@/taxhacker/views/automations";

export const metadata: Metadata = { title: "Automations" };

export default function AutomationsPage() {
  return <AutomationsView />;
}
