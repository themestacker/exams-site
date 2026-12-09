"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ExternalLink, ShieldCheck, Radio } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Navbar({
  cms,
  connected,
  apiBaseUrl,
}: {
  cms: CmsContent;
  connected: boolean;
  apiBaseUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#DCE5F2]">
      {cms.announcement_active && cms.announcement_bar && (
        <div className="bg-[#172554] text-white text-xs py-2 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#BEF264] text-[#0F172A] font-bold">
              2026 WINDOW
            </span>
            <span className="text-slate-100">{cms.announcement_bar}</span>
            <Link
              href="/contact"
              className="font-mono text-[#BEF264] underline underline-offset-4 hover:text-white transition"
            >
              Book Seat &rarr;
            </Link>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="w-9 h-9 rounded-lg bg-[#172554] text-[#BEF264] flex items-center justify-center shadow-sm group-hover:bg-[#4F46E5] group-hover:text-white transition">
            <ShieldCheck className="w-5 h-5" />
          </span>
          <div className="leading-tight">
            <div className="font-bold text-[#0F172A] tracking-tight text-base font-display">
              {cms.logo_text || cms.site_name}
            </div>
            <div className="text-[11px] text-[#475569] hidden sm:block max-w-[235px] truncate">
              {cms.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1 bg-[#F4F7FB] p-1 rounded-lg border border-[#DCE5F2]">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition ${
                  active
                    ? "bg-[#172554] text-white shadow-xs"
                    : "text-[#334155] hover:text-[#0F172A] hover:bg-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <span
            title={
              connected
                ? `Connected live to Laravel ERP (${apiBaseUrl})`
                : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
            }
            className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md border ${
              connected
                ? "bg-[#ECFCCB] text-[#365314] border-[#BEF264]"
                : "bg-[#F4F7FB] text-[#475569] border-[#DCE5F2]"
            }`}
          >
            <Radio
              className={`w-3 h-3 ${connected ? "text-[#65A30D] animate-pulse" : "text-[#94A3B8]"}`}
            />
            {connected ? "PROCTOR LIVE" : "PREVIEW"}
          </span>

          <a
            href={apiBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#334155] hover:text-[#0F172A] px-3 py-2 rounded-lg border border-[#DCE5F2] hover:bg-[#F4F7FB] transition"
          >
            ERP Admin <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <Link
            href={cms.hero_cta_link || "/contact"}
            className="px-4 py-2 rounded-lg text-xs font-bold bg-[#172554] text-white hover:bg-[#4F46E5] transition shadow-xs"
          >
            {cms.hero_cta_text || "Schedule Exam"}
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-lg text-[#0F172A] hover:bg-[#F4F7FB] border border-[#DCE5F2]"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#DCE5F2] bg-white px-4 py-4 space-y-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#F4F7FB]"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-[#DCE5F2] flex flex-col gap-2">
            <a
              href={apiBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-2 rounded-lg text-xs font-semibold border border-[#DCE5F2] text-[#334155]"
            >
              Open Laravel ERP Admin
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-lg text-xs font-bold bg-[#172554] text-white"
            >
              {cms.hero_cta_text || "Schedule Exam"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
