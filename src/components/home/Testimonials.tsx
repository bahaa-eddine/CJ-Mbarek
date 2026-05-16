"use client";

import { useTranslations, useLocale } from "next-intl";
import { Star, Quote } from "lucide-react";

interface TestimonialItem {
  name: string;
  role: string;
  text: string;
}

export function Testimonials() {
  const t = useTranslations("testimonials");
  const locale = useLocale();
  const isAr = locale === "ar";

  const items: TestimonialItem[] = t.raw("items") as TestimonialItem[];

  return (
    <section className="section-padding bg-white" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-gold-400/10 text-gold-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            {t("badge")}
          </span>
          <h2 id="testimonials-heading" className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
            {t("title")}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gold-500 to-gold-400 rounded-full mx-auto" aria-hidden="true" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <article
              key={idx}
              className={`relative bg-slate-50 rounded-2xl p-7 border border-slate-100 hover:border-navy-200 hover:shadow-lg transition-all duration-300 ${isAr ? "text-right" : "text-left"}`}
            >
              {/* Quote icon */}
              <Quote className={`absolute top-5 ${isAr ? "left-5" : "right-5"} w-8 h-8 text-slate-100`} aria-hidden="true" />

              {/* Stars */}
              <div className={`flex gap-1 mb-4 ${isAr ? "flex-row-reverse justify-end" : ""}`} aria-label="5 étoiles sur 5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" aria-hidden="true" />
                ))}
              </div>

              <blockquote className="text-slate-600 text-sm leading-relaxed mb-6">
                &ldquo;{item.text}&rdquo;
              </blockquote>

              <div className={`flex items-center gap-3 ${isAr ? "flex-row-reverse" : ""}`}>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy-700 to-navy-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-navy-900 text-sm">{item.name}</p>
                  <p className="text-slate-400 text-xs">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
