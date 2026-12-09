"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileCheck2,
  CalendarClock,
  MapPin,
  Calculator,
  Clock,
  CheckCircle2,
  ArrowRight,
  MonitorCheck,
  Accessibility,
  Phone,
} from "lucide-react";

type TabId = "exams" | "windows" | "centers";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const [tab, setTab] = useState<TabId>("exams");
  const [trackFilter, setTrackFilter] = useState<string>("All");
  const [voucherTier, setVoucherTier] = useState<number>(295);
  const [voucherSeats, setVoucherSeats] = useState<number>(25);

  const exams: any[] = erp.exams || [];
  const windows: any[] = erp.windows || [];
  const centers: any[] = erp.centers || [];

  const tracks = ["All", ...Array.from(new Set(exams.map((e) => e.track).filter(Boolean)))];
  const filteredExams =
    trackFilter === "All" ? exams : exams.filter((e) => e.track === trackFilter);

  const discountRate = voucherSeats >= 100 ? 0.2 : voucherSeats >= 50 ? 0.15 : voucherSeats >= 20 ? 0.1 : 0;
  const grossUsd = voucherTier * voucherSeats;
  const netUsd = Math.round(grossUsd * (1 - discountRate));

  return (
    <div className="space-y-8">
      {/* Tab Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE5F2] pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("exams")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition ${
              tab === "exams"
                ? "bg-[#172554] text-[#BEF264] shadow-sm"
                : "bg-white text-[#334155] border border-[#DCE5F2] hover:border-[#4F46E5]"
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            Certification Exams ({exams.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("windows")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition ${
              tab === "windows"
                ? "bg-[#172554] text-[#BEF264] shadow-sm"
                : "bg-white text-[#334155] border border-[#DCE5F2] hover:border-[#4F46E5]"
            }`}
          >
            <CalendarClock className="w-4 h-4" />
            2026 Testing Windows ({windows.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("centers")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition ${
              tab === "centers"
                ? "bg-[#172554] text-[#BEF264] shadow-sm"
                : "bg-white text-[#334155] border border-[#DCE5F2] hover:border-[#4F46E5]"
            }`}
          >
            <MapPin className="w-4 h-4" />
            US Test Centers ({centers.length})
          </button>
        </div>

        {tab === "exams" && (
          <div className="flex flex-wrap items-center gap-1.5">
            {tracks.map((tr) => (
              <button
                key={tr}
                type="button"
                onClick={() => setTrackFilter(tr)}
                className={`px-3 py-1.5 rounded-md font-mono text-[11px] font-bold transition ${
                  trackFilter === tr
                    ? "bg-[#4F46E5] text-white"
                    : "bg-white text-[#475569] border border-[#DCE5F2] hover:text-[#0F172A]"
                }`}
              >
                {tr}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tab 1: Certification Exams */}
      {tab === "exams" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredExams.map((exam, idx) => (
            <div
              key={exam.code || idx}
              className="bg-white rounded-xl border border-[#DCE5F2] hover:border-[#4F46E5] transition p-6 flex flex-col justify-between gap-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#172554] text-[#BEF264]">
                    {exam.code}
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase text-[#4F46E5] bg-[#EEF2FF] px-2.5 py-1 rounded">
                    {exam.accreditation || exam.track}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                  {exam.title}
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg bg-[#F4F7FB] border border-[#DCE5F2] px-3 py-2">
                    <div className="text-[#64748B] font-mono text-[10px] uppercase">Duration</div>
                    <div className="font-bold text-[#0F172A] mt-0.5 inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#4F46E5]" /> {exam.duration_mins} mins
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#F4F7FB] border border-[#DCE5F2] px-3 py-2">
                    <div className="text-[#64748B] font-mono text-[10px] uppercase">Pass Cut-Score</div>
                    <div className="font-bold text-[#0F172A] mt-0.5 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#65A30D]" /> {exam.passing_score}
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-xs text-[#475569] inline-flex items-center gap-1.5">
                  <MonitorCheck className="w-4 h-4 text-[#4F46E5] shrink-0" />
                  <span>
                    {exam.questions} items · {exam.mode}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCE5F2] flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] uppercase text-[#64748B]">Exam Fee (USD)</div>
                  <div className="text-2xl font-extrabold text-[#0F172A] font-display">
                    ${Number(exam.fee_usd || 0).toLocaleString("en-US")}
                  </div>
                </div>
                <Link
                  href={`/contact?type=exam_registration&subject=${encodeURIComponent(
                    `Exam Registration: ${exam.code} - ${exam.title}`
                  )}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold bg-[#172554] text-white hover:bg-[#4F46E5] transition"
                >
                  Register <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Upcoming Testing Windows */}
      {tab === "windows" && (
        <div className="bg-white rounded-xl border border-[#DCE5F2] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#172554] text-white font-mono text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Window ID</th>
                  <th className="px-5 py-3.5">Examination</th>
                  <th className="px-5 py-3.5">Testing Dates</th>
                  <th className="px-5 py-3.5">Delivery</th>
                  <th className="px-5 py-3.5">Seats</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5F2]">
                {windows.map((w, idx) => (
                  <tr key={w.window_code || idx} className="hover:bg-[#F4F7FB] transition">
                    <td className="px-5 py-4 font-mono text-xs font-bold text-[#4F46E5]">
                      {w.window_code}
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#0F172A]">{w.exam_title}</td>
                    <td className="px-5 py-4 text-[#334155] font-mono text-xs">{w.dates}</td>
                    <td className="px-5 py-4 text-[#475569] text-xs">{w.delivery}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold px-2.5 py-1 rounded ${
                          w.status === "Filling Fast"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-[#ECFCCB] text-[#365314]"
                        }`}
                      >
                        {w.seats_left} left · {w.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/contact?type=exam_registration&subject=${encodeURIComponent(
                          `Seat Booking: ${w.window_code} (${w.exam_title})`
                        )}`}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#172554] text-white hover:bg-[#4F46E5] transition"
                      >
                        Reserve <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: US Proctored Test Centers */}
      {tab === "centers" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {centers.map((c, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-[#DCE5F2] p-6 flex flex-col justify-between gap-4 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] font-bold uppercase px-2.5 py-1 rounded bg-[#ECFCCB] text-[#365314]">
                    {c.city}, {c.state}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5]">
                    <Accessibility className="w-4 h-4" /> {c.ada_booths} ADA Private Booths
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">{c.name}</h3>
                <p className="text-sm text-[#475569] mt-1.5 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
                  <span>{c.address}</span>
                </p>
                <p className="text-xs text-[#475569] mt-2 flex items-center gap-2 font-mono">
                  <Phone className="w-3.5 h-3.5 text-[#4F46E5]" />
                  <span>{c.phone}</span>
                  <span className="text-[#CBD5E1]">|</span>
                  <span>{c.workstations} Biometric Workstations</span>
                </p>
              </div>
              <div className="pt-3 border-t border-[#DCE5F2] flex justify-end">
                <Link
                  href={`/contact?type=exam_registration&subject=${encodeURIComponent(
                    `Test Center Seat Inquiry: ${c.name}`
                  )}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#172554] hover:text-[#4F46E5] transition"
                >
                  Book Center Seat <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Institutional Bulk USD Voucher Estimator */}
      <div className="rounded-2xl bg-[#172554] text-white p-6 sm:p-8 border border-[#312E81] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#BEF264]">
            <Calculator className="w-4 h-4" /> Bulk Voucher Estimator (USD)
          </div>
          <h3 className="text-xl font-bold font-display">
            University & Enterprise Seat Vouchers
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Pre-purchase transferable US exam vouchers with automatic volume tiers (10% off 20+, 15% off 50+, 20% off 100+ seats).
          </p>
        </div>

        <div className="lg:col-span-4 grid grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-[10px] uppercase text-slate-300 mb-1.5">
              Exam Tier (USD)
            </label>
            <select
              value={voucherTier}
              onChange={(e) => setVoucherTier(Number(e.target.value))}
              className="w-full rounded-lg bg-[#0B1120] border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#BEF264]"
            >
              <option value={185}>Graduate ($185)</option>
              <option value={295}>IT & Cloud ($295)</option>
              <option value={340}>Healthcare ($340)</option>
              <option value={385}>Finance ($385)</option>
            </select>
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase text-slate-300 mb-1.5">
              Candidate Seats: {voucherSeats}
            </label>
            <input
              type="range"
              min={10}
              max={150}
              step={5}
              value={voucherSeats}
              onChange={(e) => setVoucherSeats(Number(e.target.value))}
              className="w-full accent-[#BEF264] mt-2"
            />
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 bg-[#0B1120]/70 rounded-xl p-4 border border-white/10">
          <div className="lg:text-right">
            <div className="font-mono text-[10px] uppercase text-[#BEF264]">
              {discountRate > 0
                ? `${Math.round(discountRate * 100)}% Volume Discount Applied`
                : "Standard Institutional Rate"}
            </div>
            <div className="text-2xl font-extrabold font-display text-white">
              ${netUsd.toLocaleString("en-US")}
            </div>
          </div>
          <Link
            href={`/contact?type=bulk_vouchers&subject=${encodeURIComponent(
              `Bulk Voucher Order: ${voucherSeats} Seats ($${netUsd.toLocaleString("en-US")} USD)`
            )}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-[#BEF264] text-[#0F172A] hover:bg-white transition"
          >
            Request Quote <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
