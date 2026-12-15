import type { ReactNode } from "react";
import { AppShell } from "@/taxhacker/components/app-shell";
import { TaxHackerProvider } from "@/taxhacker/state/store";

export default function TaxHackerAppLayout({ children }: { children: ReactNode }) {
  return (
    <TaxHackerProvider>
      <AppShell>{children}</AppShell>
    </TaxHackerProvider>
  );
}
