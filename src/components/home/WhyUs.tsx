"use client";

import { useTranslations, useLocale } from "next-intl";
import { BadgeCheck, Zap, Trophy, Lock, MapPinned, CalendarCheck } from "lucide-react";

const icons = [BadgeCheck, Zap, Trophy, Lock, MapPinned, CalendarCheck];

interface WhyItem {
  title: string;
  description: string;
}

export function WhyUs() {
  const t = useTranslations("whyUs");
  const locale = useLocale();
  const isAr = locale === "ar";

  const items: WhyItem[] = t.raw("items") as WhyItem[];

  return (
    <section className="section-padding bg-white" aria-labelledby="whyus-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: visual */}
          <div className={`relative ${isAr ? "lg:order-2" : "lg:order-1"}`}>
            <div className="relative bg-gradient-to-br from-navy-900 to-navy-700 rounded-3xl p-8 sm:p-10 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 opacity-10" aria-hidden="true"
                style={{
                  backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 11px)"
                }}
              />
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" aria-hidden="true" />

              <div className="relative text-center mb-8">
                <div className="w-20 h-20 rounded-2xl bg-gold-400/20 border border-gold-400/30 flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" className="w-10 h-10 text-gold-400 fill-current" aria-hidden="true">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                  </svg>
                </div>
                <p className="text-white font-bold text-lg">{isAr ? "اعتماد رسمي" : "Agrément Officiel"}</p>
                <p className="text-slate-300 text-sm mt-1">{isAr ? "وزارة العدل المغربية" : "Ministère de la Justice Marocain"}</p>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { num: "500+", label: isAr ? "ملف منجز" : "Dossiers" },
                  { num: "10+", label: isAr ? "سنة خبرة" : "Ans d'exp." },
                  { num: "98%", label: isAr ? "رضا العملاء" : "Satisfaction" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/10 rounded-xl py-3 px-2">
                    <p className="text-gold-400 font-black text-xl">{s.num}</p>
                    <p className="text-slate-300 text-xs mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Decorative circles */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-400/10 rounded-full blur-2xl" aria-hidden="true" />
            </div>
          </div>

          {/* Right: content */}
          <div className={`${isAr ? "lg:order-1 text-right" : "lg:order-2 text-left"}`}>
            <span className="inline-block bg-navy-700/10 text-navy-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              {t("badge")}
            </span>
            <h2 id="whyus-heading" className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4 gold-line">
              {t("title")}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-8">{t("description")}</p>

            <div className="grid sm:grid-cols-2 gap-4">
              {items.map((item, idx) => {
                const Icon = icons[idx] || BadgeCheck;
                return (
                  <div
                    key={item.title}
                    className={`flex gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-navy-200 hover:bg-white transition-all duration-200 ${isAr ? "flex-row-reverse text-right" : ""}`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-navy-700 flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900 text-sm mb-0.5">{item.title}</p>
                      <p className="text-slate-500 text-xs leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
