import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ExternalLink, ShieldCheck } from "lucide-react";
import { APP_CONFIG, FOOTER_CREDITS } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms, apiBaseUrl }: { cms: CmsContent; apiBaseUrl: string }) {
  return (
    <footer className="bg-[#0B1120] text-[#CBD5E1] border-t-4 border-[#BEF264]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-[#172554] border border-[#BEF264]/40 flex items-center justify-center text-[#BEF264]">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <span className="font-bold text-white text-lg tracking-tight font-display">
              {cms.logo_text || cms.site_name}
            </span>
          </div>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            {cms.footer_description || cms.tagline}
          </p>
          <a
            href={`${apiBaseUrl}/website-cms`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#BEF264] hover:text-white transition"
          >
            Manage in Laravel CMS <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div>
          <h4 className="font-mono text-[11px] text-[#BEF264] uppercase tracking-widest mb-4">
            [01] Assessment Portal
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#erp-showcase" className="hover:text-white transition">
                {APP_CONFIG.navShowcaseLabel}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition">
                About Our Psychometrics
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Candidate & Board Desk
              </Link>
            </li>
            <li>
              <a
                href={apiBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                ERP Admin Portal ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] text-[#BEF264] uppercase tracking-widest mb-4">
            [02] Integrity & Policies
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/privacy-policy" className="hover:text-white transition">
                Privacy Policy (FERPA / CCPA)
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-white transition">
                Candidate Terms & Honor Code
              </Link>
            </li>
            <li>
              <Link href="/contact?type=ada_accommodation" className="hover:text-white transition">
                ADA Accommodations Desk
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] text-[#BEF264] uppercase tracking-widest mb-4">
            [03] US Testing HQ
          </h4>
          <ul className="space-y-3 text-sm text-[#94A3B8]">
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 mt-0.5 text-[#BEF264] shrink-0" />
              <a
                href={`mailto:${cms.contact_email}`}
                className="hover:text-white transition break-all"
              >
                {cms.contact_email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 mt-0.5 text-[#BEF264] shrink-0" />
              <span>{cms.contact_phone}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-[#BEF264] shrink-0" />
              <span>{cms.contact_address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 mt-0.5 text-[#BEF264] shrink-0" />
              <span>{cms.business_hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-[#94A3B8]">
          <div>{FOOTER_CREDITS}</div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#BEF264] transition">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#BEF264] transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
