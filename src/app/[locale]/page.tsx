import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyUs } from "@/components/home/WhyUs";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactCTA } from "@/components/home/ContactCTA";
import { GoogleMap } from "@/components/shared/GoogleMap";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });
  return { title: t("title"), description: t("description") };
}

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "LegalService"],
        "@id": "https://commissaire-oued-zem.ma/#business",
        name: "امبارك الشهيبة - مفوض قضائي | ECH-CHEHIBA M'BAREK - Commissaire Judiciaire",
        alternateName: ["مفوض قضائي وادي زم", "Commissaire Judiciaire Oued Zem"],
        description: "مفوض قضائي معتمد لدى المحكمة الابتدائية بوادي زم. خدمات التبليغ القضائي وتنفيذ الأحكام والمعاينات والتحصيل.",
        url: "https://commissaire-oued-zem.ma",
        telephone: "+212666081401",
        email: "contact@commissaire-oued-zem.ma",
        address: {
          "@type": "PostalAddress",
          streetAddress: "زاوية زنقة البحيرة وشارع الشهداء، الطابق الثالث، الشقة 9",
          addressLocality: "وادي زم",
          addressRegion: "خريبكة",
          addressCountry: "MA",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 32.8628,
          longitude: -6.5726,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:00",
            closes: "18:00",
          },
        ],
        priceRange: "$$",
        currenciesAccepted: "MAD",
        areaServed: [
          { "@type": "City", name: "وادي زم" },
          { "@type": "City", name: "خريبكة" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "خدمات المفوض القضائي",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "التبليغ القضائي" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "تنفيذ الأحكام" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "المعاينات" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "التحصيل" } },
          ],
        },
        sameAs: ["https://justice.gov.ma"],
      },
      {
        "@type": "WebSite",
        "@id": "https://commissaire-oued-zem.ma/#website",
        url: "https://commissaire-oued-zem.ma",
        name: "مفوض قضائي وادي زم",
        inLanguage: ["ar", "fr"],
        potentialAction: {
          "@type": "SearchAction",
          target: "https://commissaire-oued-zem.ma/search?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://commissaire-oued-zem.ma/#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://commissaire-oued-zem.ma/" },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Stats />
      <ServicesSection preview />
      <WhyUs />
      <Testimonials />
      <ContactCTA />
      <section className="py-0 bg-slate-100" aria-label="Carte de localisation">
        <GoogleMap className="h-72 sm:h-96 rounded-none" />
      </section>
    </>
  );
}
