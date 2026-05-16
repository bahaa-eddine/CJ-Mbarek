"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import {
  UserCheck, FileCheck, AlertCircle, Users,
  CheckCircle, ArrowLeft, ArrowRight, Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = { UserCheck, FileCheck, AlertCircle, Users };
type IconName = keyof typeof iconMap;

interface OffreItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  icon: string;
  highlight: boolean;
}

export function OffresSection() {
  const t = useTranslations("offres");
  const locale = useLocale();
  const isAr = locale === "ar";

  const items: OffreItem[] = t.raw("items") as OffreItem[];
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const contactHref = isAr ? "/اتصل-بنا" : "/fr/contact";

  return (
    <section className="section-padding bg-navy-950 relative overflow-hidden" aria-labelledby="offres-heading">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
        aria-hidden="true"
      />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`max-w-2xl mb-14 ${isAr ? "mr-auto text-right" : "ml-0 text-left"}`}>
          <span className="inline-flex items-center gap-1.5 bg-gold-400/10 border border-gold-400/20 text-gold-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            <Star className="w-3 h-3" aria-hidden="true" />
            {t("badge")}
          </span>
          <h2 id="offres-heading" className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t("title")}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-gold-400 rounded-full mb-4" aria-hidden="true" />
          <p className="text-slate-300 text-base leading-relaxed">{t("description")}</p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {items.map((item) => {
            const Icon = iconMap[item.icon as IconName] || UserCheck;
            return (
              <article
                key={item.id}
                className={cn(
                  "relative rounded-2xl p-6 border transition-all duration-300 flex flex-col",
                  item.highlight
                    ? "bg-gold-400/10 border-gold-400/40 hover:border-gold-400/70 shadow-lg shadow-gold-400/5"
                    : "bg-white/5 border-white/10 hover:border-white/25 hover:bg-white/8"
                )}
              >
                {item.highlight && (
                  <div className={`absolute top-4 ${isAr ? "left-4" : "right-4"}`}>
                    <span className="bg-gold-400 text-navy-950 text-xs font-bold px-2 py-0.5 rounded-full">
                      {isAr ? "الأكثر طلباً" : "Populaire"}
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                  item.highlight ? "bg-gold-400/20 border border-gold-400/30" : "bg-white/10 border border-white/10"
                )}>
                  <Icon className={cn("w-6 h-6", item.highlight ? "text-gold-400" : "text-slate-300")} aria-hidden="true" />
                </div>

                <div className={`flex-1 ${isAr ? "text-right" : "text-left"}`}>
                  <p className={cn("text-xs font-medium mb-1", item.highlight ? "text-gold-400" : "text-slate-500")}>
                    {item.subtitle}
                  </p>
                  <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{item.description}</p>

                  {/* Features */}
                  <ul className="space-y-1.5 mb-6">
                    {item.features.map((f) => (
                      <li key={f} className={cn("flex items-center gap-2 text-slate-300 text-xs", isAr ? "flex-row-reverse" : "")}>
                        <CheckCircle className={cn("w-3.5 h-3.5 shrink-0", item.highlight ? "text-gold-400" : "text-navy-400")} aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={contactHref}
                  className={cn(
                    "flex items-center gap-2 text-xs font-semibold transition-colors mt-auto",
                    isAr ? "flex-row-reverse justify-end" : "",
                    item.highlight ? "text-gold-400 hover:text-gold-300" : "text-slate-400 hover:text-white"
                  )}
                >
                  <span>{t("cta")}</span>
                  <Arrow className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className={`flex flex-wrap gap-3 ${isAr ? "justify-end" : "justify-start"}`}>
          <a
            href="tel:+212666081401"
            className="flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-950 font-bold px-6 py-3 rounded-xl text-sm transition-all duration-200 shadow-lg"
          >
            {isAr ? "اتصل للاستشارة" : "Appeler pour consulter"}
          </a>
          <Link
            href={contactHref}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl text-sm border border-white/20 transition-colors"
          >
            {t("cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
