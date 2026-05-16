import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";
import { Shield, Target, Heart, CheckCircle2, Scale, Users } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.about" });
  return { title: t("title"), description: t("description") };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const t = await getTranslations("about");
  const isAr = locale === "ar";

  const values = [t("value1"), t("value2"), t("value3"), t("value4")];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: isAr ? "من نحن - مفوض قضائي وادي زم" : "À propos - Commissaire Judiciaire Oued Zem",
    description: t("description"),
    url: `https://commissaire-oued-zem.ma/${locale}/${isAr ? "من-نحن" : "a-propos"}`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Accueil", item: `https://commissaire-oued-zem.ma/${locale}` },
        { "@type": "ListItem", position: 2, name: isAr ? "من نحن" : "À propos" },
      ],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Page hero */}
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 pt-32 pb-16">
        <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden="true"
          style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-gold-400/10 border border-gold-400/20 text-gold-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            {t("badge")}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-4">{t("title")}</h1>
          <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-gold-400 rounded-full mx-auto" aria-hidden="true" />
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main description */}
        <section className="grid lg:grid-cols-2 gap-12 items-center mb-20" aria-labelledby="about-intro">
          <div className={isAr ? "text-right lg:order-2" : "text-left lg:order-1"}>
            <h2 id="about-intro" className="text-2xl sm:text-3xl font-bold text-navy-900 mb-6 gold-line">
              {isAr ? "امبارك الشهيبة" : "ECH-CHEHIBA M'BAREK"}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-4">{t("description")}</p>
            <p className="text-slate-600 text-base leading-relaxed">{t("roleText")}</p>
          </div>
          <div className={`${isAr ? "lg:order-1" : "lg:order-2"}`}>
            <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-3xl p-8 text-center shadow-2xl">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-navy-700 to-navy-600 border-2 border-gold-400/30 flex items-center justify-center mx-auto mb-5 shadow-xl p-2.5">
                <Image
                  src="/logo.png"
                  alt={isAr ? "امبارك الشهيبة" : "ECH-CHEHIBA M'BAREK"}
                  width={60}
                  height={60}
                  className="w-full h-full object-contain brightness-0 invert opacity-90"
                />
              </div>
              <p className="text-white font-bold text-lg mb-1">{isAr ? "امبارك الشهيبة" : "ECH-CHEHIBA M'BAREK"}</p>
              <p className="text-gold-400 text-sm">{isAr ? "مفوض قضائي معتمد" : "Commissaire Judiciaire Agréé"}</p>
              <div className="w-10 h-px bg-gold-400/40 mx-auto my-4" aria-hidden="true" />
              <p className="text-slate-400 text-xs">{isAr ? "المحكمة الابتدائية بوادي زم" : "Tribunal de Première Instance d'Oued Zem"}</p>
              <div className="grid grid-cols-3 gap-3 mt-6">
                {[["500+", isAr ? "ملف" : "Dossiers"], ["10+", isAr ? "سنة" : "Ans"], ["98%", isAr ? "رضا" : "Satisf."]].map(([n, l]) => (
                  <div key={l} className="bg-white/10 rounded-xl py-2 px-1">
                    <p className="text-gold-400 font-black">{n}</p>
                    <p className="text-slate-300 text-xs">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="bg-slate-50 rounded-3xl p-8 sm:p-12 mb-12" aria-labelledby="mission-heading">
          <div className="grid md:grid-cols-3 gap-8">
            <div className={isAr ? "text-right" : "text-left"}>
              <div className="w-12 h-12 rounded-xl bg-navy-700 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <h2 id="mission-heading" className="text-xl font-bold text-navy-900 mb-3">{t("mission")}</h2>
              <p className="text-slate-600 text-sm leading-relaxed">{t("missionText")}</p>
            </div>
            <div className={isAr ? "text-right" : "text-left"}>
              <div className="w-12 h-12 rounded-xl bg-gold-400 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">{t("role")}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{t("roleText")}</p>
            </div>
            <div className={isAr ? "text-right" : "text-left"}>
              <div className="w-12 h-12 rounded-xl bg-navy-700/80 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">{t("values")}</h3>
              <ul className="space-y-2">
                {values.map((v) => (
                  <li key={v} className={`flex items-center gap-2 text-slate-600 text-sm ${isAr ? "flex-row-reverse justify-end" : ""}`}>
                    <CheckCircle2 className="w-4 h-4 text-navy-600 shrink-0" aria-hidden="true" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Legal references */}
        <section className="bg-navy-900 rounded-3xl p-8 sm:p-12 text-center" aria-labelledby="legal-ref-heading">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
            <a href="https://justice.gov.ma" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-2">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-xl p-1.5 group-hover:scale-105 transition-transform">
                <Image
                  src="/logo-ministere-justice.png"
                  alt={isAr ? "وزارة العدل المغربية" : "Ministère de la Justice Maroc"}
                  width={68}
                  height={68}
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-slate-400 text-xs group-hover:text-gold-400 transition-colors">
                {isAr ? "وزارة العدل" : "Ministère de la Justice"}
              </p>
            </a>
            <div className={isAr ? "text-right" : "text-left"}>
              <h2 id="legal-ref-heading" className="text-2xl font-bold text-white mb-3">
                {isAr ? "الإطار القانوني" : "Cadre Juridique"}
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
                {isAr
                  ? "يمارس المفوض القضائي مهامه وفق أحكام القانون رقم 81.03 المتعلق بتنظيم مهنة المفوض القضائي والمراسيم التطبيقية الصادرة عن وزارة العدل المغربية."
                  : "Le commissaire judiciaire exerce ses fonctions conformément aux dispositions de la loi 81.03 relative à l'organisation de la profession de commissaire judiciaire et aux décrets d'application émis par le Ministère de la Justice marocain."
                }
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {(isAr
              ? ["القانون 81.03", "وزارة العدل", "المحكمة الابتدائية"]
              : ["Loi 81.03", "Ministère de la Justice", "Tribunal de Première Instance"]
            ).map((tag) => (
              <span key={tag} className="bg-white/10 text-slate-300 text-xs px-3 py-1.5 rounded-full border border-white/10">
                {tag}
              </span>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
