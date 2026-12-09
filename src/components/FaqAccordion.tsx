"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className={`rounded-xl border bg-white transition ${
              isOpen ? "border-[#4F46E5] shadow-sm" : "border-[#DCE5F2]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 transition ${
                    isOpen
                      ? "bg-[#BEF264] text-[#0F172A]"
                      : "bg-[#F4F7FB] text-[#475569] border border-[#DCE5F2]"
                  }`}
                >
                  Q{idx + 1}
                </span>
                <span className="font-bold text-[#0F172A] text-sm sm:text-base">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#4F46E5] shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pl-[4.25rem] text-sm text-[#475569] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
