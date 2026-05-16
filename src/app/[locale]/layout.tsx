import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "@/app/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });

  const baseUrl = "https://commissaire-oued-zem.ma";
  const isAr = locale === "ar";

  return {
    title: {
      default: t("title"),
      template: `%s | ${isAr ? "امبارك الشهيبة" : "ECH-CHEHIBA M'BAREK"}`,
    },
    description: t("description"),
    keywords: isAr
      ? ["مفوض قضائي وادي زم", "مفوض قضائي خريبكة", "تبليغ قضائي", "تنفيذ الأحكام", "امبارك الشهيبة"]
      : ["commissaire judiciaire oued zem", "huissier oued zem", "commissaire judiciaire khouribga", "signification judiciaire", "ECH-CHEHIBA"],
    authors: [{ name: isAr ? "امبارك الشهيبة" : "ECH-CHEHIBA M'BAREK" }],
    creator: isAr ? "امبارك الشهيبة" : "ECH-CHEHIBA M'BAREK",
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        ar: `${baseUrl}/ar`,
        fr: `${baseUrl}/fr`,
      },
    },
    openGraph: {
      type: "website",
      locale: isAr ? "ar_MA" : "fr_MA",
      alternateLocale: isAr ? "fr_MA" : "ar_MA",
      url: `${baseUrl}/${locale}`,
      siteName: isAr ? "امبارك الشهيبة - مفوض قضائي" : "ECH-CHEHIBA M'BAREK - Commissaire Judiciaire",
      title: t("title"),
      description: t("description"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const isAr = locale === "ar";

  return (
    <html lang={locale} dir={isAr ? "rtl" : "ltr"}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#0d1530" />
        <meta name="geo.region" content="MA-05" />
        <meta name="geo.placename" content="Oued Zem" />
        <meta name="geo.position" content="32.8628;-6.5726" />
        <meta name="ICBM" content="32.8628, -6.5726" />
      </head>
      <body className={isAr ? "font-cairo" : "font-inter"}>
        <NextIntlClientProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
