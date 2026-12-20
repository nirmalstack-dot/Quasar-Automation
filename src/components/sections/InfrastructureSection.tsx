"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Zap,
  Droplets,
  Route,
  Plane,
  MapPin,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

const INFRA_ICONS = {
  building: Building2,
  power: Zap,
  water: Droplets,
  connectivity: Route,
} as const;

export function InfrastructureSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <section
      id="infrastructure"
      className="bg-white py-16 text-[#102C3A] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.infrastructure.eyebrow}
          title={t.infrastructure.title}
          subtitle={t.infrastructure.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.infrastructure.items.map((item, idx) => {
            const Icon = INFRA_ICONS[item.id as keyof typeof INFRA_ICONS];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-2xl border border-[#102C3A]/12 bg-[#F5F8F6] p-6 transition hover:border-[#16865F]/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#071923] text-[#5DE0B0]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-lg bg-[#16865F]/12 px-2.5 py-1 font-mono text-xs font-bold text-[#16865F]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#071923]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#102C3A]/80">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#16865F]/30 bg-[#071923] p-6 text-white sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5DE0B0]">
                <Plane className="h-4 w-4" />
                <span>{t.infrastructure.strategicEyebrow}</span>
              </div>
              <h3 className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl">
                {t.infrastructure.strategicTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.infrastructure.strategicText}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <div className="inline-flex flex-col items-start rounded-xl border border-[#5DE0B0]/25 bg-[#102C3A] p-4 text-left lg:items-end lg:text-right">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5DE0B0]">
                  <MapPin className="h-4 w-4" />
                  <span>{t.infrastructure.airportLabel}</span>
                </div>
                <p className="mt-1 font-heading text-2xl font-bold text-white">
                  {t.infrastructure.airportValue}
                </p>
                <p className="text-xs text-slate-300">
                  {t.infrastructure.airportSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
