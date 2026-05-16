import type { Metadata } from "next";
import { getTranslations, getLocale } from "next-intl/server";
import { ContactForm } from "@/components/contact/ContactForm";
import { GoogleMap } from "@/components/shared/GoogleMap";
import { Phone, MapPin, Clock, Scale } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return { title: t("title"), description: t("description") };
}

export default async function ContactPage() {
  const locale = await getLocale();
  const t = await getTranslations("contact");
  const isAr = locale === "ar";

  const infoItems = [
    { icon: Phone, label: t("phoneLabel"), value: "0666 08 14 01", href: "tel:+212666081401" },
    { icon: MapPin, label: t("address"), value: t("addressValue") },
    { icon: Clock, label: t("hours"), value: t("hoursValue") },
    { icon: Scale, label: t("court"), value: t("courtValue") },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: isAr ? "اتصل بنا - مفوض قضائي وادي زم" : "Contact - Commissaire Judiciaire Oued Zem",
    url: `https://commissaire-oued-zem.ma/${locale}/${isAr ? "اتصل-بنا" : "contact"}`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Accueil", item: `https://commissaire-oued-zem.ma/${locale}` },
        { "@type": "ListItem", position: 2, name: isAr ? "اتصل بنا" : "Contact" },
      ],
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
          <p className="text-slate-300 text-base max-w-xl mx-auto">{t("description")}</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className={isAr ? "lg:order-2 text-right" : "lg:order-1 text-left"}>
            <h2 className="text-2xl font-bold text-navy-900 mb-8 gold-line">
              {isAr ? "معلومات الاتصال" : "Informations de contact"}
            </h2>

            <div className="space-y-5 mb-8">
              {infoItems.map((item) => (
                <div key={item.label} className={`flex items-start gap-4 ${isAr ? "flex-row-reverse" : ""}`}>
                  <div className="w-11 h-11 rounded-xl bg-navy-700 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5 font-medium">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} dir="ltr" className="text-navy-900 font-semibold text-sm hover:text-gold-500 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-navy-900 font-semibold text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/212666081401?text=${encodeURIComponent(isAr ? "السلام عليكم، أريد الاستفسار" : "Bonjour, je souhaite me renseigner")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20BA5B] text-white font-bold py-4 rounded-xl transition-colors text-sm shadow-lg mb-5"
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.525 5.845L.057 23.273a.75.75 0 00.918.918l5.428-1.468A11.956 11.956 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.724 9.724 0 01-4.947-1.35l-.355-.21-3.656.99.99-3.655-.21-.355A9.724 9.724 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
              </svg>
              <span>{isAr ? "تواصل عبر واتساب" : "Contacter via WhatsApp"}</span>
            </a>

            {/* Map */}
            <GoogleMap className="h-56 rounded-2xl" />
          </div>

          {/* Form */}
          <div className={isAr ? "lg:order-1" : "lg:order-2"}>
            <ContactForm />
          </div>
        </div>
      </main>
    </>
  );
}
