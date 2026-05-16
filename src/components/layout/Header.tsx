"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";

const navItems = ["home", "about", "services", "contact"] as const;

const navPaths: Record<string, Record<string, string>> = {
  home: { ar: "/", fr: "/fr" },
  about: { ar: "/من-نحن", fr: "/fr/a-propos" },
  services: { ar: "/الخدمات", fr: "/fr/services" },
  contact: { ar: "/اتصل-بنا", fr: "/fr/contact" },
};

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAr = locale === "ar";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100"
          : "bg-transparent"
      )}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href={isAr ? "/" : "/fr"}
            className="flex items-center gap-3 group"
            aria-label={isAr ? "الصفحة الرئيسية" : "Accueil"}
          >
            <div className="w-11 h-11 flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="Logo"
                width={44}
                height={44}
                className={cn("w-11 h-11 object-contain transition-all", !scrolled && "brightness-0 invert")}
              />
            </div>
            <div className="hidden sm:block">
              <p className={cn(
                "font-bold text-navy-900 leading-none text-sm",
                !scrolled && "text-white"
              )}>
                {isAr ? "امبارك الشهيبة" : "ECH-CHEHIBA M'BAREK"}
              </p>
              <p className={cn(
                "text-xs mt-0.5",
                scrolled ? "text-slate-500" : "text-white/80"
              )}>
                {isAr ? "مفوض قضائي" : "Commissaire Judiciaire"}
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label={isAr ? "التنقل الرئيسي" : "Navigation principale"}>
            {navItems.map((item) => {
              const href = navPaths[item][locale] || navPaths[item].fr;
              const isActive = pathname === href || (item === "home" && (pathname === "/" || pathname === "/fr"));
              return (
                <Link
                  key={item}
                  href={href}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-navy-700 text-white"
                      : scrolled
                        ? "text-slate-700 hover:text-navy-700 hover:bg-slate-50"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                  )}
                >
                  {t(item)}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher scrolled={scrolled} />
            <a
              href="tel:+212666081401"
              className="flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
              aria-label={isAr ? "اتصل بنا" : "Nous appeler"}
            >
              <Phone className="w-4 h-4" />
              <span>{t("callNow")}</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitcher scrolled={scrolled} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2 rounded-lg transition-colors",
                scrolled ? "text-navy-900 hover:bg-slate-100" : "text-white hover:bg-white/10"
              )}
              aria-label={isOpen ? (isAr ? "إغلاق القائمة" : "Fermer") : (isAr ? "فتح القائمة" : "Ouvrir")}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label={isAr ? "قائمة الجوال" : "Menu mobile"}>
            {navItems.map((item) => {
              const href = navPaths[item][locale] || navPaths[item].fr;
              const isActive = pathname === href;
              return (
                <Link
                  key={item}
                  href={href}
                  className={cn(
                    "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                    isActive
                      ? "bg-navy-700 text-white"
                      : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {t(item)}
                </Link>
              );
            })}
            <a
              href="tel:+212666081401"
              className="mt-2 flex items-center justify-center gap-2 bg-gold-400 text-white px-4 py-3 rounded-xl text-sm font-semibold"
            >
              <Phone className="w-4 h-4" />
              <span dir="ltr">0666 08 14 01</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
