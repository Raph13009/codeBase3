import type { Metadata } from "next";
import { AuditView } from "@/taxhacker/views/audit";

export const metadata: Metadata = { title: "Audit trail" };

export default function AuditPage() {
  return <AuditView />;
}
