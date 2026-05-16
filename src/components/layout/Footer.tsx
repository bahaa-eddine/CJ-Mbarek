import Link from "next/link";
import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";

export async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tContact = await getTranslations("contact");
  const isAr = locale === "ar";

  const navLinks = [
    { key: "home", href: isAr ? "/" : "/fr" },
    { key: "about", href: isAr ? "/من-نحن" : "/fr/a-propos" },
    { key: "services", href: isAr ? "/الخدمات" : "/fr/services" },
    { key: "contact", href: isAr ? "/اتصل-بنا" : "/fr/contact" },
  ];

  const serviceLinks = isAr
    ? [
        { label: "التبليغ القضائي", href: "/الخدمات" },
        { label: "تنفيذ الأحكام", href: "/الخدمات" },
        { label: "المعاينات", href: "/الخدمات" },
        { label: "التحصيل", href: "/الخدمات" },
        { label: "استشارة قانونية", href: "/الخدمات" },
        { label: "رأي قانوني وإنذار", href: "/الخدمات" },
      ]
    : [
        { label: "Signification des actes", href: "/fr/services" },
        { label: "Exécution des jugements", href: "/fr/services" },
        { label: "Constats", href: "/fr/services" },
        { label: "Recouvrement", href: "/fr/services" },
        { label: "Consultation juridique", href: "/fr/services" },
        { label: "Avis et mise en demeure", href: "/fr/services" },
      ];

  return (
    <footer className="bg-navy-950 text-white" role="contentinfo">
      {/* Top CTA bar */}
      <div className="bg-gold-500 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-navy-950 font-semibold text-sm text-center sm:text-start">
            {isAr ? "هل تحتاج خدمة قضائية عاجلة؟ تواصل معنا الآن" : "Besoin d'un service judiciaire urgent ? Contactez-nous maintenant"}
          </p>
          <a
            href="tel:+212666081401"
            className="flex items-center gap-2 bg-navy-900 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-navy-800 transition-colors shrink-0"
          >
            <Phone className="w-4 h-4" />
            <span dir="ltr">0666 08 14 01</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 flex items-center justify-center">
                <Image src="/logo.png" alt="Logo" width={40} height={40} className="w-10 h-10 object-contain brightness-0 invert" />
              </div>
              <div>
                <p className="font-bold text-sm text-white leading-none">
                  {isAr ? "امبارك الشهيبة" : "ECH-CHEHIBA M'BAREK"}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isAr ? "مفوض قضائي" : "Commissaire Judiciaire"}
                </p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{t("description")}</p>

            <div className="mt-5 flex flex-col gap-3">
              <a href="tel:+212666081401" className="flex items-center gap-2 text-sm text-slate-300 hover:text-gold-400 transition-colors group">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span dir="ltr">0666 08 14 01</span>
              </a>
              <div className="flex items-start gap-2 text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>{tContact("addressValue")}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                <span>{tContact("hoursValue")}</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{t("links")}</h3>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <Link href={link.href} className="text-slate-400 hover:text-gold-400 text-sm transition-colors">
                    {tNav(link.key as "home" | "about" | "services" | "contact")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{t("services")}</h3>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 hover:text-gold-400 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{t("legal")}</h3>

            {/* Ministry accreditation badge */}
            <a
              href="https://justice.gov.ma"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-3 py-2.5 mb-4 transition-colors group"
            >
              <Image
                src="/logo-ministere-justice.png"
                alt={isAr ? "وزارة العدل المغربية" : "Ministère de la Justice Maroc"}
                width={36}
                height={36}
                className="w-9 h-9 object-contain shrink-0"
              />
              <div>
                <p className="text-white text-xs font-semibold leading-tight group-hover:text-gold-400 transition-colors">
                  {isAr ? "وزارة العدل" : "Ministère de la Justice"}
                </p>
                <p className="text-slate-500 text-xs mt-0.5">
                  {isAr ? "المملكة المغربية" : "Royaume du Maroc"}
                </p>
              </div>
            </a>

            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="https://adala.justice.gov.ma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-slate-400 hover:text-gold-400 text-sm transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {isAr ? "بوابة عدالة" : "Portail Adala"}
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-gold-400 text-sm transition-colors">{t("privacy")}</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-gold-400 text-sm transition-colors">{t("terms")}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {isAr ? "امبارك الشهيبة — مفوض قضائي" : "ECH-CHEHIBA M'BAREK — Commissaire Judiciaire"}.{" "}
            {t("rights")}.
          </p>
          <p className="flex items-center gap-1">
            {isAr ? "المحكمة الابتدائية بوادي زم" : "Tribunal de Première Instance d'Oued Zem"}
          </p>
        </div>
      </div>
    </footer>
  );
}
