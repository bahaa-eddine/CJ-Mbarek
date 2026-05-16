"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

// AR (default, no prefix) ↔ FR (/fr/...)
const pathMap: Record<string, string> = {
  "/": "/fr",
  "/fr": "/",
  "/من-نحن": "/fr/a-propos",
  "/fr/a-propos": "/من-نحن",
  "/الخدمات": "/fr/services",
  "/fr/services": "/الخدمات",
  "/اتصل-بنا": "/fr/contact",
  "/fr/contact": "/اتصل-بنا",
};

export function LanguageSwitcher({ scrolled = true }: { scrolled?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const handleSwitch = () => {
    const target = pathMap[pathname] ?? (locale === "ar" ? "/fr" : "/");
    router.push(target);
  };

  return (
    <button
      onClick={handleSwitch}
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all duration-200",
        scrolled
          ? "border-slate-200 text-slate-600 hover:border-navy-300 hover:text-navy-700 hover:bg-slate-50"
          : "border-white/30 text-white/90 hover:border-white/60 hover:bg-white/10"
      )}
      aria-label={locale === "ar" ? "Passer au français" : "التحويل للعربية"}
    >
      <span className="text-base leading-none">{locale === "ar" ? "🇫🇷" : "🇲🇦"}</span>
      <span>{locale === "ar" ? "FR" : "ع"}</span>
    </button>
  );
}
