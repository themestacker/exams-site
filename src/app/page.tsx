import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Layers,
  ShieldCheck,
  Database,
  Activity,
} from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

const SCANTRON_LETTERS = ["A", "B", "C", "D", "E", "F"];

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Blueprint Scantron Hero */}
        <section className="bg-exam-grid border-b border-[#DCE5F2] py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              {cms.hero_badge && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#172554] text-[#BEF264] font-mono text-[11px] font-bold uppercase tracking-wider shadow-xs">
                  <Activity className="w-3.5 h-3.5" />
                  {cms.hero_badge}
                </div>
              )}

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#0F172A] tracking-tight leading-[1.06]">
                {cms.hero_title}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] max-w-2xl leading-relaxed">
                {cms.hero_subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={cms.hero_cta_link || "/contact"}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-bold bg-[#172554] text-[#BEF264] hover:bg-[#4F46E5] hover:text-white shadow-sm transition"
                >
                  {cms.hero_cta_text || "Schedule an Exam"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {cms.hero_secondary_cta_text && (
                  <Link
                    href={cms.hero_secondary_cta_link || "#erp-showcase"}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-bold bg-white text-[#172554] border border-[#CBD5E1] hover:border-[#4F46E5] transition"
                  >
                    {cms.hero_secondary_cta_text}
                  </Link>
                )}
              </div>

              {/* Scantron Verification Strip */}
              <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-[#334155]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#65A30D]" /> ISO 17024 & NCCA Ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#65A30D]" /> ADA Accommodations Built-In
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#65A30D]" /> Instant USD Vouchers
                </span>
              </div>
            </div>

            {/* Live Proctoring & Exam Console */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#172554] text-white border border-[#312E81] shadow-xl overflow-hidden">
                <div className="px-6 py-4 bg-[#0B1120] border-b border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#BEF264]" />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#BEF264] font-bold">
                      PROCTORING ENGINE // {connected ? "LIVE API" : "READY"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[10px]">
                    {["A", "B", "C", "D"].map((l, i) => (
                      <span
                        key={l}
                        className={`w-5 h-5 rounded-full flex items-center justify-center font-bold ${
                          i === 1
                            ? "bg-[#BEF264] text-[#0F172A]"
                            : "border border-white/25 text-white/60"
                        }`}
                      >
                        {l}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Connected Assessment ERP
                      </div>
                      <div className="text-lg font-bold font-display text-white mt-0.5">
                        {cms.site_name}
                      </div>
                    </div>
                    <Database className="w-5 h-5 text-[#BEF264]" />
                  </div>

                  {cms.hero_image_url ? (
                    <img
                      src={cms.hero_image_url}
                      alt={cms.site_name}
                      className="w-full h-40 object-cover rounded-xl border border-white/15"
                    />
                  ) : null}

                  <div className="grid grid-cols-2 gap-3">
                    {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#0B1120]/70 border border-white/10 p-4"
                      >
                        <div className="font-mono text-2xl font-bold text-[#BEF264]">
                          {st.value}
                          <span className="text-white/80">{st.suffix || ""}</span>
                        </div>
                        <div className="text-xs text-slate-300 mt-1 leading-snug">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#0B1120]/80 border border-white/10 p-3.5 flex items-center justify-between gap-3 text-xs">
                    <span className="text-slate-300">
                      Update exam windows & copy in Laravel Admin CMS.
                    </span>
                    <a
                      href={`${apiBaseUrl}/website-cms`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 font-mono font-bold text-[#BEF264] underline underline-offset-4 hover:text-white"
                    >
                      Edit CMS
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Modules Grid with Scantron Badges */}
        <section className="py-20 bg-white border-b border-[#DCE5F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded bg-[#EEF2FF] text-[#4F46E5] border border-[#C7D2FE] mb-3">
                <Layers className="w-3.5 h-3.5" /> Connected Assessment Modules
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                {cms.features_section_title}
              </h2>
              <p className="text-base text-[#475569] mt-3 leading-relaxed">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(cms.features_json || []).map((feat, idx) => (
                <div
                  key={idx}
                  className="group rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] hover:bg-white hover:border-[#4F46E5] transition p-6 flex flex-col justify-between gap-4 relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#172554] group-hover:bg-[#BEF264] transition" />
                  <div className="pl-2">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="w-9 h-9 rounded-full bg-[#172554] text-[#BEF264] font-mono font-bold text-sm flex items-center justify-center">
                        {SCANTRON_LETTERS[idx % SCANTRON_LETTERS.length]}
                      </span>
                      {feat.badge && (
                        <span className="font-mono text-[10px] font-bold uppercase px-2.5 py-1 rounded bg-[#ECFCCB] text-[#365314] border border-[#BEF264]">
                          {feat.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-[#0F172A]">{feat.title}</h3>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live ERP Showcase */}
        <section id="erp-showcase" className="py-20 bg-exam-grid border-b border-[#DCE5F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded bg-[#172554] text-[#BEF264] mb-3">
                  <Database className="w-3.5 h-3.5" /> Live Exam & Testing Center Data
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                  {cms.showcase_title}
                </h2>
                <p className="text-base text-[#475569] mt-2.5 leading-relaxed">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="font-mono text-xs text-[#475569]">
                Endpoint:{" "}
                <code className="bg-white border border-[#DCE5F2] px-2.5 py-1 rounded text-[#172554]">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* End-to-End Assessment Lifecycle */}
        <section className="py-20 bg-exam-grid-dark text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <span className="font-mono text-xs uppercase tracking-widest text-[#BEF264] font-bold">
                PSYCHOMETRIC WORKFLOW
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2">
                From Registration to Verified Credential
              </h2>
              <p className="text-slate-300 mt-2.5 text-sm sm:text-base">
                Every stage connects cleanly between this testing storefront and our {cms.site_name} backend operations.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {APP_CONFIG.workflowSteps.map((ws) => (
                <div
                  key={ws.step}
                  className="rounded-xl bg-[#0B1120]/80 border border-white/15 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex items-center justify-center px-3 py-1 rounded bg-[#BEF264] text-[#0F172A] font-mono text-xs font-bold">
                      STEP {ws.step}
                    </div>
                    <h3 className="font-bold text-white text-lg mt-4">{ws.title}</h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">{ws.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Psychometric Board & Enterprise Endorsements */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-20 bg-white border-b border-[#DCE5F2]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#4F46E5] mb-2">
                  <ShieldCheck className="w-4 h-4" /> Verified US Testing Boards
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                  Trusted by Credentialing Leaders
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.testimonials_json.map((t, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F8FAFC] border border-[#DCE5F2] p-6 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1 text-[#4F46E5]">
                          {Array.from({ length: t.rating || 5 }).map((_, s) => (
                            <Star key={s} className="w-4 h-4 fill-[#4F46E5]" />
                          ))}
                        </div>
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#ECFCCB] text-[#365314]">
                          VERIFIED
                        </span>
                      </div>
                      <p className="text-sm text-[#334155] leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#DCE5F2]">
                      <div className="font-bold text-[#0F172A] text-sm">{t.name}</div>
                      <div className="text-xs text-[#475569] mt-0.5">
                        {t.role} · {t.organization}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Accordion */}
        <section className="py-20 bg-exam-grid">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
                CANDIDATE & PROCTORING FAQ
              </span>
              <h2 className="text-3xl font-extrabold text-[#0F172A] mt-2">
                Frequently Asked Questions
              </h2>
              <p className="text-[#475569] mt-2 text-sm">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#4F46E5] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
              <div className="max-w-2xl">
                <div className="font-mono text-xs uppercase tracking-widest text-[#BEF264] font-bold mb-2">
                  US ASSESSMENT & PROCTORING DESK
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {cms.cta_banner_title}
                </h2>
                <p className="text-indigo-100 mt-2 text-sm sm:text-base">
                  {cms.cta_banner_subtitle}
                </p>
              </div>
              <Link
                href={cms.cta_banner_button_link || "/contact"}
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-bold bg-[#BEF264] text-[#0F172A] hover:bg-white shadow-lg transition"
              >
                {cms.cta_banner_button_text || "Contact Us"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
