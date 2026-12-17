import type { Metadata } from "next";
import { FrontierView } from "@/taxhacker/views/frontier";

export const metadata: Metadata = { title: "Tax Frontier" };

export default function FrontierPage() {
  return <FrontierView />;
}
