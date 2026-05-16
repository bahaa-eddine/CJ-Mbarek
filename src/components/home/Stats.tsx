"use client";

import { useTranslations, useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, start]);

  return count;
}

function StatCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const count = useCountUp(value, 2000, started);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center p-6">
      <p className="text-4xl sm:text-5xl font-black text-white mb-2 tabular-nums" dir="ltr">
        {count}{suffix}
      </p>
      <p className="text-slate-300 text-sm font-medium">{label}</p>
    </div>
  );
}

export function Stats() {
  const t = useTranslations("stats");
  const locale = useLocale();
  const isAr = locale === "ar";

  const stats = [
    { value: 500, suffix: "+", label: t("cases") },
    { value: 10, suffix: "+", label: t("years") },
    { value: 98, suffix: "%", label: t("clients") },
    { value: 3, suffix: "", label: t("courts") },
  ];

  return (
    <section className="bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 relative overflow-hidden" aria-label={isAr ? "إحصائيات" : "Statistiques"}>
      <div className="absolute inset-0 opacity-5" aria-hidden="true"
        style={{ backgroundImage: "linear-gradient(45deg, #d4a853 25%, transparent 25%, transparent 75%, #d4a853 75%), linear-gradient(45deg, #d4a853 25%, transparent 25%, transparent 75%, #d4a853 75%)", backgroundSize: "40px 40px", backgroundPosition: "0 0, 20px 20px" }}
      />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y divide-white/10 lg:divide-y-0">
          {stats.map((s) => (
            <StatCard key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
