"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";

export function ContactForm() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(
    APP_CONFIG.inquiryTypes[0]?.value || "general"
  );
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [extra, setExtra] = useState<Record<string, string>>({});

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    message: string;
    ref?: string;
  } | null>(null);

  useEffect(() => {
    const qType = searchParams.get("type");
    const qSubject = searchParams.get("subject");
    if (qType) setInquiryType(qType);
    if (qSubject) setSubject(qSubject);
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    const cleanMetadata: Record<string, string> = {};
    for (const [k, v] of Object.entries(extra)) {
      if (v.trim()) cleanMetadata[k] = v.trim();
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          organization,
          inquiry_type: inquiryType,
          subject,
          message,
          metadata: Object.keys(cleanMetadata).length > 0 ? cleanMetadata : undefined,
        }),
      });
      const json = await res.json();

      if (res.ok && json.success) {
        setResult({
          type: "success",
          message:
            json.message ||
            "Your assessment inquiry has been logged in our Laravel ERP Admin Panel!",
          ref: json.data?.reference_code,
        });
        setName("");
        setEmail("");
        setPhone("");
        setOrganization("");
        setSubject("");
        setMessage("");
        setExtra({});
      } else {
        setResult({
          type: "error",
          message:
            json.message ||
            "Please check your details or verify the Laravel backend server is running.",
        });
      }
    } catch {
      setResult({
        type: "error",
        message: "Network error while sending inquiry to the ERP backend.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] transition";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-[#DCE5F2] p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div className="border-b border-[#DCE5F2] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#4F46E5]">
          CANDIDATE & BOARD INTAKE FORM
        </span>
        <h2 className="text-xl font-bold text-[#0F172A] mt-1 font-display">
          Submit an Assessment Request
        </h2>
        <p className="text-xs text-[#475569] mt-1">
          Every inquiry syncs directly to the {APP_CONFIG.brand} Laravel Admin Panel with a tracking ID.
        </p>
      </div>

      {result && (
        <div
          className={`rounded-xl p-4 border flex items-start gap-3 text-sm ${
            result.type === "success"
              ? "bg-[#ECFCCB] border-[#BEF264] text-[#365314]"
              : "bg-rose-50 border-rose-200 text-rose-900"
          }`}
        >
          {result.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-[#65A30D] shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-semibold">{result.message}</div>
            {result.ref && (
              <div className="text-xs mt-1 font-mono bg-white/90 inline-block px-2 py-0.5 rounded border border-[#BEF264]">
                Reference ID: {result.ref}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-mono text-[11px] font-bold uppercase text-[#334155] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block font-mono text-[11px] font-bold uppercase text-[#334155] mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block font-mono text-[11px] font-bold uppercase text-[#334155] mb-1.5">
            US Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (303) 555-0147"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block font-mono text-[11px] font-bold uppercase text-[#334155] mb-1.5">
            University / Board / Employer
          </label>
          <input
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Organization or institution name"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block font-mono text-[11px] font-bold uppercase text-[#334155] mb-1.5">
            Request Category
          </label>
          <select
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className={inputClass}
          >
            {APP_CONFIG.inquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {APP_CONFIG.extraFields.map((field) => (
          <div key={field.key}>
            <label className="block font-mono text-[11px] font-bold uppercase text-[#334155] mb-1.5">
              {field.label}
            </label>
            <input
              type="text"
              value={extra[field.key] || ""}
              onChange={(e) =>
                setExtra((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              placeholder={field.placeholder}
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div>
        <label className="block font-mono text-[11px] font-bold uppercase text-[#334155] mb-1.5">
          Subject *
        </label>
        <input
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Exam code, voucher count, or proctoring question"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block font-mono text-[11px] font-bold uppercase text-[#334155] mb-1.5">
          Details *
        </label>
        <textarea
          required
          rows={5}
          minLength={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share target testing window, preferred US center, ADA accommodations, or seat volume..."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold bg-[#172554] text-[#BEF264] hover:bg-[#4F46E5] hover:text-white shadow-sm transition disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Submitting to ERP...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" /> Submit Assessment Inquiry
          </>
        )}
      </button>
    </form>
  );
}
