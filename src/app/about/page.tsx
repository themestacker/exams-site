import Link from "next/link";
import { Target, Eye, HeartHandshake, Users, ArrowRight } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-exam-grid-dark text-white py-20 border-b-4 border-[#BEF264]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 rounded bg-[#BEF264] text-[#0F172A] mb-4">
              About {cms.site_name}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight max-w-4xl">
              {cms.about_title}
            </h1>
            <p className="text-lg text-slate-300 mt-4 leading-relaxed max-w-3xl">
              {cms.about_subtitle}
            </p>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-[#DCE5F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Our Story</h2>
              <p className="text-[#475569] leading-relaxed text-base whitespace-pre-line">
                {cms.about_story}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {(cms.stats_json || []).map((s, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#DCE5F2] p-4 bg-[#F4F7FB]"
                  >
                    <div className="font-mono text-2xl font-bold text-[#172554]">
                      {s.value}
                      {s.suffix || ""}
                    </div>
                    <div className="text-xs text-[#475569] mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-xl border border-[#DCE5F2] p-6 bg-[#F8FAFC]">
                <div className="flex items-center gap-2 font-bold text-[#0F172A] mb-2">
                  <Target className="w-5 h-5 text-[#4F46E5]" /> Our Mission
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">{cms.mission}</p>
              </div>
              <div className="rounded-xl border border-[#DCE5F2] p-6 bg-[#F8FAFC]">
                <div className="flex items-center gap-2 font-bold text-[#0F172A] mb-2">
                  <Eye className="w-5 h-5 text-[#4F46E5]" /> Our Vision
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">{cms.vision}</p>
              </div>
            </div>
          </div>
        </section>

        {(cms.values_json || []).length > 0 && (
          <section className="py-16 bg-exam-grid border-b border-[#DCE5F2]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#4F46E5] mb-2">
                <HeartHandshake className="w-4 h-4" /> Guiding Principles
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mb-8">
                Assessment Standards We Uphold
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.values_json.map((v, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl border border-[#DCE5F2] p-6 shadow-xs"
                  >
                    <span className="inline-block font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#ECFCCB] text-[#365314] mb-3">
                      0{i + 1}
                    </span>
                    <h3 className="font-bold text-[#0F172A] text-lg">{v.title}</h3>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed">{v.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {(cms.team_json || []).length > 0 && (
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#4F46E5] mb-2">
                <Users className="w-4 h-4" /> Psychometric Leadership
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mb-8">
                Meet Our Leadership Team
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.team_json.map((member, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#DCE5F2] p-6 bg-[#F8FAFC]"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#172554] text-[#BEF264] font-mono font-bold text-base flex items-center justify-center mb-4">
                      {member.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <h3 className="font-bold text-[#0F172A] text-lg">{member.name}</h3>
                    <div className="text-xs font-semibold text-[#4F46E5] mt-0.5">
                      {member.role}
                    </div>
                    <p className="text-sm text-[#475569] mt-3 leading-relaxed">{member.bio}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-bold bg-[#172554] text-[#BEF264] hover:bg-[#4F46E5] hover:text-white shadow-sm transition"
                >
                  Connect With Our Assessment Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
