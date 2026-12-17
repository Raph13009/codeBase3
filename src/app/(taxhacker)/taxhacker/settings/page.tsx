import type { Metadata } from "next";
import { SettingsView } from "@/taxhacker/views/settings";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return <SettingsView />;
}
