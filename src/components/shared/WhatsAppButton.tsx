"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";

export function WhatsAppButton() {
  const locale = useLocale();
  const [visible, setVisible] = useState(false);
  const isAr = locale === "ar";

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const message = isAr
    ? "السلام عليكم، أريد الاستفسار عن خدماتكم"
    : "Bonjour, je souhaite me renseigner sur vos services";

  const whatsappUrl = `https://wa.me/212666081401?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 end-6 z-50 flex items-center gap-3 group"
      aria-label={isAr ? "تواصل عبر واتساب" : "Contacter via WhatsApp"}
    >
      {/* Tooltip */}
      <span className="hidden group-hover:flex bg-white text-slate-700 text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg border border-slate-100 whitespace-nowrap">
        {isAr ? "تواصل عبر واتساب" : "Contactez-nous sur WhatsApp"}
      </span>

      {/* Button */}
      <div className="relative w-14 h-14 rounded-full bg-[#25D366] shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center">
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 text-white fill-current"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.525 5.845L.057 23.273a.75.75 0 00.918.918l5.428-1.468A11.956 11.956 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.724 9.724 0 01-4.947-1.35l-.355-.21-3.656.99.99-3.655-.21-.355A9.724 9.724 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
        </svg>
      </div>
    </a>
  );
}
