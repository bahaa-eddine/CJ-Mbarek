"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  q: string;
  a: string;
}

export function FAQ() {
  const t = useTranslations("faq");
  const locale = useLocale();
  const isAr = locale === "ar";
  const [open, setOpen] = useState<number | null>(0);

  const items: FAQItem[] = t.raw("items") as FAQItem[];

  return (
    <section className="section-padding bg-slate-50" aria-labelledby="faq-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12`}>
          <span className="inline-block bg-navy-700/10 text-navy-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            {t("badge")}
          </span>
          <h2 id="faq-heading" className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
            {t("title")}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-gold-400 rounded-full mx-auto mb-4" aria-hidden="true" />
          <p className="text-slate-600 text-base">{t("description")}</p>
        </div>

        <div className="space-y-3" role="list">
          {items.map((item, idx) => (
            <div
              key={idx}
              role="listitem"
              className={cn(
                "bg-white rounded-2xl border overflow-hidden transition-all duration-200",
                open === idx ? "border-navy-200 shadow-md" : "border-slate-100 shadow-sm"
              )}
            >
              <button
                onClick={() => setOpen(open === idx ? null : idx)}
                className={cn(
                  "w-full flex items-center justify-between gap-4 px-6 py-5 text-sm font-semibold transition-colors",
                  open === idx ? "text-navy-800" : "text-slate-700 hover:text-navy-700",
                  isAr ? "flex-row-reverse text-right" : "text-left"
                )}
                aria-expanded={open === idx}
                aria-controls={`faq-answer-${idx}`}
                id={`faq-question-${idx}`}
              >
                <span className="flex-1">{item.q}</span>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 shrink-0 text-navy-500 transition-transform duration-300",
                    open === idx ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>

              <div
                id={`faq-answer-${idx}`}
                role="region"
                aria-labelledby={`faq-question-${idx}`}
                className={cn(
                  "overflow-hidden transition-all duration-300",
                  open === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <p className={cn(
                  "px-6 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-50 pt-4",
                  isAr ? "text-right" : "text-left"
                )}>
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
