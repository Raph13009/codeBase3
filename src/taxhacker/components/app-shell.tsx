"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  BookOpen,
  Bot,
  CalendarClock,
  LayoutDashboard,
  Menu,
  Play,
  Settings,
  Shield,
  Store,
  Waypoints,
  X,
} from "lucide-react";
import { thHref } from "@/taxhacker/lib/base";
import { demoSteps } from "@/taxhacker/lib/demo-steps";
import { useTaxHacker } from "@/taxhacker/state/store";

const NAV = [
  { href: thHref("/"), label: "Overview", icon: LayoutDashboard },
  { href: thHref("/agents"), label: "Agents", icon: Bot },
  { href: thHref("/knowledge"), label: "Knowledge", icon: BookOpen },
  { href: thHref("/audit"), label: "Audit trail", icon: Shield },
  { href: thHref("/frontier"), label: "Tax Frontier", icon: Waypoints },
  { href: thHref("/marketplace"), label: "Marketplace", icon: Store },
  { href: thHref("/automations"), label: "Automations", icon: CalendarClock },
  { href: thHref("/settings"), label: "Settings", icon: Settings },
];

function isActive(pathname: string, href: string) {
  if (href === thHref("/")) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { data, demoOn, demoIndex, setDemoOn, setDemoIndex } = useTaxHacker();
  const [open, setOpen] = useState(false);
  const step = demoSteps[demoIndex];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="th-shell">
      {open && <button className="th-scrim" type="button" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <aside className="th-rail" data-open={open}>
        <button className="th-btn th-rail-close" type="button" onClick={() => setOpen(false)} aria-label="Close menu">
          <X size={16} /> Close
        </button>
        <Link href={thHref("/")} className="th-mark" onClick={() => setOpen(false)}>
          <strong>TaxHacker</strong>
          <span>POC</span>
        </Link>
        <nav className="th-nav">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive(pathname, item.href)}
                onClick={() => setOpen(false)}
              >
                <Icon />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="th-rail-foot">
          Sample file
          <div>
            <em>{data.settings.companyDisplay}</em>
          </div>
          {data.company.siren} · {data.company.fy}
        </div>
      </aside>
      <div className="th-main">
        <header className="th-top">
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button className="th-btn th-menu" type="button" onClick={() => setOpen((v) => !v)} aria-label="Menu">
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
            <div className="th-top-meta">
              <strong>
                {data.settings.companyDisplay} · {data.company.contact.role}
              </strong>
              <span>
                {data.company.hq} · {data.settings.timezone}
              </span>
            </div>
          </div>
          <div className="th-top-actions">
            <span className="th-chip th-chip-ledger th-chip-desktop">Demo data</span>
            <button
              className={demoOn ? "th-btn" : "th-btn th-btn-ledger"}
              type="button"
              onClick={() => {
                setDemoOn(true);
                setDemoIndex(0);
              }}
            >
              <Play size={14} />
              <span className="th-demo-label-full">3-minute demo</span>
              <span className="th-demo-label-short">Demo</span>
            </button>
          </div>
        </header>
        <div className="th-body">{children}</div>
        {demoOn && step && (
          <div className="th-demo" role="region" aria-label="Demo guide">
            <div>
              <strong>
                {demoIndex + 1} / {demoSteps.length} · {step.title}
              </strong>
              <p style={{ margin: "6px 0 0", color: "var(--th-fog)", maxWidth: "72ch" }}>{step.body}</p>
              <ol>
                {demoSteps.map((s, i) => (
                  <li key={s.id} data-on={i <= demoIndex} />
                ))}
              </ol>
            </div>
            <div className="th-demo-actions" style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Link className="th-btn th-btn-ledger" href={step.href}>
                Open step
              </Link>
              <button
                className="th-btn"
                type="button"
                disabled={demoIndex === 0}
                onClick={() => setDemoIndex(Math.max(0, demoIndex - 1))}
              >
                Back
              </button>
              {demoIndex < demoSteps.length - 1 ? (
                <button className="th-btn th-btn-ledger" type="button" onClick={() => setDemoIndex(demoIndex + 1)}>
                  Next
                </button>
              ) : (
                <button className="th-btn" type="button" onClick={() => setDemoOn(false)}>
                  Close
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
