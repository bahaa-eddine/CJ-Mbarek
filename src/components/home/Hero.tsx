"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Phone, MessageCircle, MapPin, Shield, Zap, Award, Clock } from "lucide-react";

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isAr = locale === "ar";

  const waMessage = isAr
    ? "السلام عليكم، أريد الاستفسار عن خدماتكم"
    : "Bonjour, je souhaite me renseigner sur vos services";

  const badges = [
    { icon: Shield, label: t("certified") },
    { icon: Clock, label: t("available") },
    { icon: Zap, label: t("fast") },
    { icon: Award, label: t("experience") },
  ];

  return (
    <section
      className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Gold accent line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-28 md:py-32 md:pt-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={isAr ? "text-right" : "text-left"}>
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold px-4 py-2 rounded-full mb-6 ${isAr ? "flex-row-reverse" : ""}`}>
              <Shield className="w-3.5 h-3.5" />
              <span>{t("badge")}</span>
            </div>

            {/* Main heading */}
            <h1
              id="hero-heading"
              className={`text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-2 ${isAr ? "font-cairo" : "font-inter"}`}
            >
              {t("title")}
            </h1>

            <p className="text-xl sm:text-2xl font-semibold text-gold-400 mb-2">{t("subtitle")}</p>

            <p className="text-sm text-slate-400 mb-6 font-medium">{t("court")}</p>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
              {t("description")}
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-wrap gap-3 mb-10 ${isAr ? "justify-end" : "justify-start"}`}>
              <a
                href="tel:+212666081401"
                className="flex items-center gap-2.5 bg-gold-400 hover:bg-gold-500 text-navy-950 font-bold px-6 py-3.5 rounded-xl text-sm transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                aria-label={isAr ? "اتصل بنا الآن" : "Nous appeler maintenant"}
              >
                <Phone className="w-4 h-4" />
                <span>{t("callBtn")}</span>
              </a>
              <a
                href={`https://wa.me/212666081401?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20BA5B] text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                aria-label={isAr ? "تواصل عبر واتساب" : "Nous contacter sur WhatsApp"}
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t("whatsappBtn")}</span>
              </a>
              <a
                href="https://maps.google.com/?q=Oued+Zem+Maroc"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded-xl text-sm border border-white/20 hover:border-white/40 transition-all duration-200"
                aria-label={isAr ? "عرض الموقع على الخريطة" : "Voir l'itinéraire"}>
                <MapPin className="w-4 h-4" />
                <span>{t("mapBtn")}</span>
              </a>
            </div>

            {/* Trust badges */}
            <div className={`flex flex-wrap gap-3 ${isAr ? "justify-end" : "justify-start"}`}>
              {badges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 bg-white/5 border border-white/10 text-slate-300 text-xs px-3 py-1.5 rounded-lg"
                >
                  <Icon className="w-3.5 h-3.5 text-gold-400" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual card */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Main card */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 shadow-2xl">
                <div className="text-center mb-8">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-navy-700 to-navy-800 border-2 border-gold-400/30 flex items-center justify-center mx-auto mb-4 shadow-xl p-3">
                    <Image
                      src="/logo.png"
                      alt={isAr ? "امبارك الشهيبة" : "ECH-CHEHIBA M'BAREK"}
                      width={72}
                      height={72}
                      className="w-full h-full object-contain brightness-0 invert opacity-90"
                    />
                  </div>
                  <h2 className={`text-xl font-bold text-white mb-1 ${isAr ? "font-cairo" : ""}`}>
                    {isAr ? "امبارك الشهيبة" : "ECH-CHEHIBA M'BAREK"}
                  </h2>
                  <p className="text-gold-400 text-sm font-medium">
                    {isAr ? "مفوض قضائي معتمد" : "Commissaire Judiciaire Agréé"}
                  </p>
                  <div className="w-12 h-0.5 bg-gold-400 mx-auto mt-3 rounded-full" />
                </div>

                {/* Info grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    { label: isAr ? "المحكمة" : "Tribunal", value: isAr ? "وادي زم" : "Oued Zem" },
                    { label: isAr ? "الاختصاص" : "Spécialité", value: isAr ? "مدني وتجاري" : "Civil & Commercial" },
                    { label: isAr ? "المنطقة" : "Zone", value: isAr ? "خريبكة" : "Khouribga" },
                    { label: isAr ? "الخبرة" : "Expertise", value: isAr ? "متعددة" : "Diversifiée" },
                  ].map((item) => (
                    <div key={item.label} className="bg-white/5 rounded-xl p-3 text-center">
                      <p className="text-xs text-slate-400 mb-1">{item.label}</p>
                      <p className="text-white text-sm font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>

                <a
                  href="tel:+212666081401"
                  className="flex items-center justify-center gap-2 w-full bg-gold-400 hover:bg-gold-500 text-navy-950 font-bold py-3 rounded-xl transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span dir="ltr">0666 08 14 01</span>
                </a>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold-400/10 rounded-full blur-xl" aria-hidden="true" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-navy-500/20 rounded-full blur-xl" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
        <svg viewBox="0 0 1440 60" className="w-full" preserveAspectRatio="none">
          <path d="M0,0 C480,60 960,60 1440,0 L1440,60 L0,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
