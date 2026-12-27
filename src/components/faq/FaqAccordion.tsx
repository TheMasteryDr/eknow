"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  showCategoryFilter?: boolean;
}

export function FaqAccordion({ items, showCategoryFilter = false }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const filtered =
    activeCategory === "All" ? items : items.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-6">
      {showCategoryFilter && categories.length > 2 && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter FAQs by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                activeCategory === cat
                  ? "border-[#3A4392] bg-[#3A4392] text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-[#3A4392] hover:text-[#3A4392]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-xs">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-trigger-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F8FAFF] sm:px-6 cursor-pointer"
                >
                  <span className="font-display text-base font-semibold text-[#0F172A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-[#3A4392] transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
              </h3>
              <div
                id={`faq-panel-${item.id}`}
                role="region"
                aria-labelledby={`faq-trigger-${item.id}`}
                hidden={!isOpen}
                className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6"
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
