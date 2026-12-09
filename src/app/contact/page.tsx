import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-exam-grid">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-exam-grid-dark text-white py-16 border-b-4 border-[#BEF264]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 rounded bg-[#BEF264] text-[#0F172A] mb-3">
              US Testing & Proctoring Desk
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Contact {cms.site_name}
            </h1>
            <p className="text-slate-300 mt-3 max-w-2xl text-base">
              Submit your exam registration, bulk USD voucher request, or proctoring partnership inquiry — delivered straight to our Laravel ERP Admin Panel.
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-[#DCE5F2] p-6 shadow-xs space-y-5">
                <h2 className="text-lg font-bold text-[#0F172A]">US Assessment Headquarters</h2>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 mt-0.5 shrink-0 text-[#4F46E5]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase font-bold text-[#64748B]">
                        Email
                      </div>
                      <a
                        href={`mailto:${cms.contact_email}`}
                        className="font-semibold text-[#0F172A] hover:underline"
                      >
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 mt-0.5 shrink-0 text-[#4F46E5]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase font-bold text-[#64748B]">
                        Phone
                      </div>
                      <div className="font-semibold text-[#0F172A]">{cms.contact_phone}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-[#4F46E5]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase font-bold text-[#64748B]">
                        Address
                      </div>
                      <div className="text-[#334155]">{cms.contact_address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 mt-0.5 shrink-0 text-[#4F46E5]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase font-bold text-[#64748B]">
                        Operating Hours
                      </div>
                      <div className="text-[#334155]">{cms.business_hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#172554] text-white rounded-2xl p-6 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm text-[#BEF264]">
                  <ShieldCheck className="w-4 h-4" /> Laravel ERP Inbox Sync
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Submissions POST to{" "}
                  <code className="bg-[#0B1120] px-1.5 py-0.5 rounded font-mono text-[#BEF264]">
                    /api/public/contact
                  </code>{" "}
                  and appear immediately inside the <strong>Contact Inquiries</strong> queue.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white rounded-2xl border border-[#DCE5F2] p-8 text-sm text-[#64748B]">
                    Loading assessment intake form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
