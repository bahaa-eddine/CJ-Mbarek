import { getTranslations, getLocale } from "next-intl/server";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";

export async function ContactCTA() {
  const locale = await getLocale();
  const tContact = await getTranslations("contact");
  const isAr = locale === "ar";

  const contactHref = isAr ? "/اتصل-بنا" : "/fr/contact";
  const waMsg = isAr
    ? "السلام عليكم، أريد الاستفسار عن خدماتكم"
    : "Bonjour, je souhaite me renseigner sur vos services";

  return (
    <section className="section-padding bg-gradient-to-br from-navy-950 to-navy-800 relative overflow-hidden" aria-labelledby="contact-cta-heading">
      <div className="absolute inset-0 opacity-5" aria-hidden="true"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
      />
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={isAr ? "text-right" : "text-left"}>
            <span className="inline-block bg-gold-400/10 border border-gold-400/20 text-gold-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              {tContact("badge")}
            </span>
            <h2 id="contact-cta-heading" className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {tContact("title")}
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-gold-400 rounded-full mb-6" aria-hidden="true" />
            <p className="text-slate-300 text-base leading-relaxed mb-8">
              {tContact("description")}
            </p>

            {/* Info cards */}
            <div className="space-y-3">
              {[
                { icon: Phone, label: tContact("phoneLabel"), value: "0666 08 14 01", href: "tel:+212666081401" },
                { icon: MapPin, label: tContact("address"), value: tContact("addressValue") },
                { icon: Clock, label: tContact("hours"), value: tContact("hoursValue") },
              ].map((item) => (
                <div key={item.label} className={`flex items-start gap-3 ${isAr ? "flex-row-reverse text-right" : ""}`}>
                  <div className="w-8 h-8 rounded-lg bg-gold-400/10 border border-gold-400/20 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-gold-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} dir="ltr" className="text-white text-sm font-medium hover:text-gold-400 transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-white text-sm font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action card */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
            <h3 className={`text-xl font-bold text-white mb-6 ${isAr ? "text-right" : "text-left"}`}>
              {isAr ? "تواصل معنا الآن" : "Contactez-nous maintenant"}
            </h3>

            <div className="space-y-3 mb-6">
              <a
                href="tel:+212666081401"
                className="flex items-center justify-center gap-3 w-full bg-gold-400 hover:bg-gold-500 text-navy-950 font-bold py-4 rounded-xl transition-all duration-200 text-sm shadow-lg hover:shadow-xl"
                aria-label={isAr ? "اتصل الآن" : "Appeler maintenant"}
              >
                <Phone className="w-5 h-5" />
                <span>{isAr ? "اتصل الآن" : "Appeler maintenant"}</span>
                <span dir="ltr">0666 08 14 01</span>
              </a>
              <a
                href={`https://wa.me/212666081401?text=${encodeURIComponent(waMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20BA5B] text-white font-bold py-4 rounded-xl transition-all duration-200 text-sm shadow-lg"
                aria-label={isAr ? "واتساب" : "WhatsApp"}
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={contactHref}
                className="flex items-center justify-center gap-3 w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-4 rounded-xl transition-colors text-sm border border-white/20"
              >
                {isAr ? "نموذج الاتصال" : "Formulaire de contact"}
              </a>
            </div>

            <div className="flex items-center gap-2 text-slate-400 text-xs justify-center">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tContact("hoursValue")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
