"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Gauge,
  Settings,
  Droplets,
  Factory,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { servicesData } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

const ICON_MAP = {
  car: Car,
  gauge: Gauge,
  settings: Settings,
  droplets: Droplets,
  factory: Factory,
} as const;

export function ServicesSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const [selectedId, setSelectedId] = useState<string>(servicesData[0].id);

  const selectedServiceIndex = Math.max(
    0,
    servicesData.findIndex((s) => s.id === selectedId)
  );
  const selectedLocalized = t.services.items[selectedServiceIndex] ?? t.services.items[0];

  return (
    <section
      id="services"
      className="bg-[#071923] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t.services.eyebrow}
            title={t.services.title}
            subtitle={t.services.subtitle}
            theme="dark"
          />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[#5DE0B0]/35 bg-[#102C3A] px-5 py-3 text-sm font-semibold text-[#5DE0B0] transition hover:bg-[#16865F] hover:text-white lg:self-auto"
          >
            <span>{t.services.ctaQuote}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const isSelected = selectedId === service.id;
            const localized = t.services.items[index] ?? service;

            return (
              <motion.article
                key={service.id}
                id={service.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`group relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                  isSelected
                    ? "border-[#5DE0B0] bg-[#102C3A] shadow-[0_18px_40px_-18px_rgba(93,224,176,0.35)]"
                    : "border-white/10 bg-[#102C3A]/65 hover:border-[#5DE0B0]/45 hover:-translate-y-1"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#5DE0B0]/25 bg-[#071923] text-[#5DE0B0] transition group-hover:bg-[#16865F] group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#5DE0B0]/80">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-white">
                    {localized.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {localized.shortDescription}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#5DE0B0]">
                    {localized.machiningFocus}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    aria-expanded={isSelected}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5DE0B0] transition hover:text-white cursor-pointer"
                  >
                    <span>
                      {isSelected ? t.services.viewingDetails : t.services.exploreDetails}
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <Link
                    href="/contact"
                    className="text-xs font-medium text-slate-300 hover:text-white transition"
                  >
                    {t.services.enquire}
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedId}-${lang}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mt-8 rounded-2xl border border-[#5DE0B0]/30 bg-[#102C3A] p-6 sm:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5DE0B0]">
                  {t.services.selectedEyebrow}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-white">
                  {selectedLocalized.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {selectedLocalized.detailedSummary}
                </p>
              </div>
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t.services.coveredLabel}
                </p>
                <ul className="mt-3 space-y-2">
                  {selectedLocalized.applications.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-100"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5DE0B0]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
