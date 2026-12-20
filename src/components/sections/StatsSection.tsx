"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function StatsSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <section
      id="stats"
      aria-label="Company Key Figures"
      className="relative border-y border-[#5DE0B0]/15 bg-[#071923] py-12 text-white sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {t.stats.items.map((stat, idx) => (
            <div
              key={stat.id}
              className="group relative overflow-hidden rounded-2xl border border-[#5DE0B0]/20 bg-[#102C3A]/75 p-6 transition duration-300 hover:border-[#5DE0B0]/50 hover:-translate-y-0.5"
            >
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#16865F]/20 blur-xl transition group-hover:bg-[#5DE0B0]/20"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between">
                <p className="font-heading text-3xl font-bold text-[#5DE0B0] sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <span className="font-mono text-[11px] font-semibold text-slate-400">
                  0{idx + 1}
                </span>
              </div>
              <h2 className="mt-2 font-heading text-base font-semibold text-white">
                {stat.label}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
