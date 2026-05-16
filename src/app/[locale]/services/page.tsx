import type { Metadata } from "next";
import { getTranslations, getLocale } from "next-intl/server";
import Link from "next/link";
import {
  FileText, Gavel, Search, Banknote, Scale, Briefcase,
  ArrowLeft, ArrowRight, CheckCircle,
  MessageSquare, ClipboardList, Bell, Handshake,
} from "lucide-react";
import { OffresSection } from "@/components/home/OffresSection";
import { FAQ } from "@/components/home/FAQ";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.services" });
  return { title: t("title"), description: t("description") };
}

const iconMap = { FileText, Gavel, Search, Banknote, Scale, Briefcase, MessageSquare, ClipboardList, Bell, Handshake };
type IconName = keyof typeof iconMap;

type ServiceDetail = { id: string; features: string[] };

const serviceDetails: Record<string, ServiceDetail[]> = {
  ar: [
    { id: "tabligh",    features: ["تبليغ رسمي بجميع أنواع الوثائق القضائية", "احترام الآجال القانونية", "محضر رسمي موقع ومختوم", "تتبع حالة التبليغ"] },
    { id: "tanfidh",    features: ["تنفيذ الأحكام النهائية والمؤقتة", "الحجز على المنقولات والعقارات", "الحجز لدى الغير", "تقارير تفصيلية عن التنفيذ"] },
    { id: "tahsil",     features: ["تحصيل الديون التجارية", "متابعة الكمبيالات والشيكات", "إجراءات التحصيل القانونية", "تفاوض وتسوية ودية"] },
    { id: "istichara",  features: ["دراسة شاملة للملف", "تقييم فرص النجاح", "شرح المسطرة المناسبة", "تقدير التكاليف الأولي"] },
    { id: "indar",      features: ["صياغة قانونية دقيقة", "تبليغ رسمي موثق", "محضر الإنذار معتمد", "متابعة ما بعد الإنذار"] },
    { id: "moayyana",   features: ["معاينة الأضرار والحوادث", "معاينة العقارات والمحلات التجارية", "محضر موثق قانونياً", "صور وأدلة معتمدة"] },
    { id: "ray",        features: ["تحليل قانوني معمق", "مرجعية قانونية دقيقة", "وثيقة رسمية مختومة", "صالح للاحتجاج القانوني"] },
    { id: "wasata",     features: ["تمثيل قانوني في التفاوض", "صياغة اتفاقية الصلح", "توثيق الاتفاق رسمياً", "توفير الوقت والتكلفة"] },
    { id: "civil",      features: ["تسيير الإجراءات المدنية", "تبليغ الاستدعاءات والأوامر", "إيداع المقالات والمذكرات", "مرافقة الملفات القضائية"] },
    { id: "commerce",   features: ["النزاعات التجارية", "إجراءات التسوية القضائية", "التصفية والإفلاس", "تنفيذ العقود التجارية"] },
  ],
  fr: [
    { id: "signification",  features: ["Signification de tous types d'actes judiciaires", "Respect des délais légaux", "Procès-verbal officiel signé et tamponné", "Suivi du statut de la signification"] },
    { id: "execution",      features: ["Exécution des jugements définitifs et provisoires", "Saisie des meubles et immeubles", "Saisie entre les mains de tiers", "Rapports détaillés sur l'exécution"] },
    { id: "recouvrement",   features: ["Recouvrement de créances commerciales", "Suivi des lettres de change et chèques", "Procédures de recouvrement légales", "Négociation et règlement amiable"] },
    { id: "consultation",   features: ["Étude complète du dossier", "Évaluation des chances de succès", "Explication de la procédure adaptée", "Estimation préliminaire des coûts"] },
    { id: "miseendemeure",  features: ["Rédaction juridique précise", "Signification officielle documentée", "Procès-verbal de mise en demeure", "Suivi post-notification"] },
    { id: "constats",       features: ["Constat de dommages et accidents", "Constat d'immeubles et locaux commerciaux", "Procès-verbal juridiquement documenté", "Photos et preuves certifiées"] },
    { id: "avis",           features: ["Analyse juridique approfondie", "Références légales précises", "Document officiel tamponné", "Valeur juridique opposable"] },
    { id: "mediation",      features: ["Représentation juridique en négociation", "Rédaction de l'accord amiable", "Formalisation officielle", "Gain de temps et d'argent"] },
    { id: "civiles",        features: ["Gestion des procédures civiles", "Signification des assignations et ordonnances", "Dépôt des mémoires et conclusions", "Accompagnement des dossiers judiciaires"] },
    { id: "commerciales",   features: ["Litiges commerciaux", "Procédures de règlement judiciaire", "Liquidation et faillite", "Exécution des contrats commerciaux"] },
  ],
};

export default async function ServicesPage() {
  const locale = await getLocale();
  const t = await getTranslations("services");
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  interface ServiceItem { id: string; title: string; description: string; icon: string }
  const services: ServiceItem[] = t.raw("items") as ServiceItem[];
  const details = isAr ? serviceDetails.ar : serviceDetails.fr;

  const contactHref = isAr ? "/اتصل-بنا" : "/fr/contact";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    provider: { "@type": "LocalBusiness", name: "امبارك الشهيبة - مفوض قضائي" },
    areaServed: { "@type": "City", name: "وادي زم" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.description },
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-gold-400/10 border border-gold-400/20 text-gold-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            {t("badge")}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-4">{t("title")}</h1>
          <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-gold-400 rounded-full mx-auto mb-4" aria-hidden="true" />
          <p className="text-slate-300 text-base max-w-2xl mx-auto">{t("description")}</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon as IconName] || FileText;
            const detail = details[idx];

            return (
              <article
                key={service.id}
                className={`bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${isAr ? "text-right" : "text-left"}`}
              >
                <div className="bg-gradient-to-r from-navy-900 to-navy-700 p-6">
                  <div className={`flex items-center gap-4 ${isAr ? "flex-row-reverse" : ""}`}>
                    <div className="w-12 h-12 rounded-xl bg-gold-400/20 border border-gold-400/30 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-gold-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 mb-0.5">0{idx + 1}</p>
                      <h2 className="text-lg font-bold text-white">{service.title}</h2>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">{service.description}</p>

                  {detail && (
                    <ul className="space-y-2 mb-6">
                      {detail.features.map((f) => (
                        <li key={f} className={`flex items-center gap-2 text-slate-600 text-sm ${isAr ? "flex-row-reverse" : ""}`}>
                          <CheckCircle className="w-4 h-4 text-navy-600 shrink-0" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href={contactHref}
                    className={`inline-flex items-center gap-2 text-navy-700 font-semibold text-sm hover:text-gold-500 transition-colors ${isAr ? "flex-row-reverse" : ""}`}
                  >
                    <span>{isAr ? "طلب الخدمة" : "Demander ce service"}</span>
                    <Arrow className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-r from-navy-900 to-navy-800 rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            {isAr ? "هل تحتاج مساعدة في اختيار الخدمة المناسبة؟" : "Besoin d'aide pour choisir le bon service ?"}
          </h2>
          <p className="text-slate-300 text-sm mb-6 max-w-xl mx-auto">
            {isAr
              ? "فريقنا مستعد للإجابة على جميع استفساراتكم ومساعدتكم في تحديد الإجراءات القانونية المناسبة لوضعكم."
              : "Notre équipe est prête à répondre à toutes vos questions et à vous aider à déterminer les procédures légales appropriées à votre situation."}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="tel:+212666081401" className="flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-950 font-bold px-6 py-3 rounded-xl text-sm transition-colors">
              {isAr ? "اتصل بنا" : "Nous appeler"}
            </a>
            <Link href={contactHref} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl text-sm border border-white/20 transition-colors">
              {isAr ? "نموذج الاتصال" : "Formulaire de contact"}
            </Link>
          </div>
        </div>
      </main>

      <OffresSection />
      <FAQ />
    </>
  );
}
