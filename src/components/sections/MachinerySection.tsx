"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ZoomIn, ArrowRight, Cpu } from "lucide-react";
import {
  machinesData,
  vmcSpecifications,
  type MachineItem,
} from "@/data/machines";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function MachinerySection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openLightbox = (index: number, machine: MachineItem) => {
    setActiveIndex(index);
    trackEvent("machinery_image_view", { machine_name: machine.name });
  };

  const handlePrev = () => {
    if (activeIndex === null) return;
    const nextIdx = (activeIndex - 1 + machinesData.length) % machinesData.length;
    setActiveIndex(nextIdx);
    trackEvent("machinery_image_view", {
      machine_name: machinesData[nextIdx].name,
    });
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    const nextIdx = (activeIndex + 1) % machinesData.length;
    setActiveIndex(nextIdx);
    trackEvent("machinery_image_view", {
      machine_name: machinesData[nextIdx].name,
    });
  };

  return (
    <section
      id="machinery"
      className="bg-white py-16 text-[#102C3A] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t.machinery.eyebrow}
            title={t.machinery.title}
            subtitle={t.machinery.subtitle}
          />
          <Link
            href="/quality"
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#16865F] hover:text-[#102C3A] transition lg:self-auto"
          >
            <span>{t.machinery.viewInstruments}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 2-Column Desktop & Tablet / 1-Column Mobile Machinery Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {machinesData.map((machine, index) => {
            const localized = t.machinery.items[index];
            const category = localized?.category ?? machine.category;
            const shortRole = localized?.shortRole ?? machine.shortRole;
            const highlights = localized?.highlights ?? machine.highlights;

            return (
              <motion.article
                key={machine.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#102C3A]/12 bg-[#F5F8F6] shadow-[0_14px_40px_-22px_rgba(7,25,35,0.28)] transition hover:border-[#16865F]/45"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(index, machine)}
                  aria-label={`Open full view of ${machine.name}`}
                  className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-white p-5 sm:h-80 cursor-zoom-in"
                >
                  <Image
                    src={machine.image}
                    alt={machine.alt}
                    width={machine.width}
                    height={machine.height}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#102C3A]/15 bg-[#071923]/85 px-3 py-1 text-[11px] font-medium text-white opacity-95 transition group-hover:bg-[#16865F]">
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>{t.machinery.inspectBtn}</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <span className="inline-block rounded-full bg-[#16865F]/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#16865F]">
                      {category}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-bold text-[#071923]">
                      {machine.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#102C3A]/80">{shortRole}</p>
                  </div>

                  <ul className="mt-4 grid gap-1.5 border-t border-[#102C3A]/10 pt-4 text-xs text-[#102C3A]/85 sm:grid-cols-2">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#16865F]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Separate Technical Specification Comparison Table */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-[#102C3A]/15 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#102C3A]/10 bg-[#071923] px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16865F]/25 text-[#5DE0B0]">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold">
                  {t.machinery.tableTitle}
                </h3>
                <p className="text-xs text-slate-300">{t.machinery.tableSub}</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="text-xs font-semibold text-[#5DE0B0] hover:underline"
            >
              {t.machinery.tableCta}
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#102C3A]/10 bg-[#F5F8F6] text-xs font-semibold uppercase tracking-wider text-[#102C3A]">
                  <th className="px-6 py-4">{t.machinery.colMachine}</th>
                  <th className="px-6 py-4">X (mm)</th>
                  <th className="px-6 py-4">Y (mm)</th>
                  <th className="px-6 py-4">Z (mm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#102C3A]/10">
                {vmcSpecifications.map((row) => (
                  <tr
                    key={row.machine}
                    className="transition hover:bg-[#F5F8F6]/70"
                  >
                    <td className="px-6 py-4 font-heading font-bold text-[#071923]">
                      {row.machine}
                    </td>
                    <td className="px-6 py-4 font-mono font-semibold text-[#16865F]">
                      {row.xMm} mm
                    </td>
                    <td className="px-6 py-4 font-mono font-semibold text-[#16865F]">
                      {row.yMm} mm
                    </td>
                    <td className="px-6 py-4 font-mono font-semibold text-[#16865F]">
                      {row.zMm} mm
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ImageLightbox
        machine={activeIndex !== null ? machinesData[activeIndex] : null}
        onClose={() => setActiveIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
