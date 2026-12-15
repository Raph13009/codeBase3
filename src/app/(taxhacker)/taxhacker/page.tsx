import type { Metadata } from "next";
import { OverviewView } from "@/taxhacker/views/overview";

export const metadata: Metadata = { title: "Overview" };

export default function TaxHackerOverviewPage() {
  return <OverviewView />;
}
