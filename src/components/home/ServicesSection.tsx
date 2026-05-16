"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { FileText, Search, Banknote, Scale, Briefcase, ArrowLeft, ArrowRight, Gavel, MessageSquare, ClipboardList, Bell, Handshake } from "lucide-react";

const iconMap = {
  FileText,
  Gavel,
  Search,
  Banknote,
  Scale,
  Briefcase,
  MessageSquare,
  ClipboardList,
  Bell,
  Handshake,
};

type IconName = keyof typeof iconMap;

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export function ServicesSection({ preview = false }: { preview?: boolean }) {
  const t = useTranslations("services");
  const locale = useLocale();
  const isAr = locale === "ar";

  const allServices: ServiceItem[] = t.raw("items") as ServiceItem[];
  const services = preview ? allServices.slice(0, 6) : allServices;
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const servicesHref = isAr ? "/الخدمات" : "/fr/services";

  return (
    <section className="section-padding bg-slate-50" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`max-w-2xl ${isAr ? "mr-auto text-right" : "ml-0 text-left"} mb-12`}>
          <span className="inline-block bg-navy-700/10 text-navy-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            {t("badge")}
          </span>
          <h2 id="services-heading" className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4 gold-line">
            {t("title")}
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">{t("description")}</p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon as IconName] || FileText;
            return (
              <article
                key={service.id}
                className="group bg-white rounded-2xl p-6 border border-slate-100 hover:border-navy-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-navy-700/8 group-hover:bg-navy-700 flex items-center justify-center mb-4 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-navy-700 group-hover:text-white transition-colors duration-300" aria-hidden="true" />
                </div>

                {/* Number */}
                <span className="text-xs font-bold text-slate-300 mb-2 block">0{idx + 1}</span>

                <h3 className={`text-lg font-bold text-navy-900 mb-3 ${isAr ? "text-right" : "text-left"}`}>
                  {service.title}
                </h3>
                <p className={`text-slate-500 text-sm leading-relaxed mb-5 ${isAr ? "text-right" : "text-left"}`}>
                  {service.description}
                </p>

                <Link
                  href={servicesHref}
                  className={`flex items-center gap-1.5 text-navy-700 font-semibold text-xs hover:text-gold-500 transition-colors group/link ${isAr ? "flex-row-reverse justify-end" : ""}`}
                >
                  <span>{t("learnMore")}</span>
                  <Arrow className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

        {/* View all CTA */}
        <div className={`mt-10 ${isAr ? "text-right" : "text-left"}`}>
          <Link
            href={servicesHref}
            className="inline-flex items-center gap-2 bg-navy-700 hover:bg-navy-800 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg text-sm"
          >
            <span>{isAr ? "جميع الخدمات" : "Tous les services"}</span>
            <Arrow className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
