"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Ruler, ArrowRight } from "lucide-react";
import {
  instrumentsData,
  instrumentCategories,
  type InstrumentCategory,
} from "@/data/instruments";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function QualitySection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | InstrumentCategory
  >("All");

  const filteredInstruments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return instrumentsData.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.instrument.toLowerCase().includes(q) ||
        item.rangeOrSize.toLowerCase().includes(q) ||
        item.make.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section
      id="quality"
      className="bg-[#F5F8F6] bg-industrial-grid-light py-16 text-[#102C3A] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t.quality.eyebrow}
            title={t.quality.title}
            subtitle={t.quality.subtitle}
          />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#16865F] hover:text-[#102C3A] transition lg:self-auto"
          >
            <span>{t.quality.ctaSubmit}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#102C3A]/10 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#102C3A]/50" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.quality.searchPlaceholder}
                aria-label="Search measuring instruments"
                className="w-full rounded-xl border border-[#102C3A]/15 bg-[#F5F8F6] py-2.5 pl-10 pr-4 text-sm text-[#071923] placeholder:text-[#102C3A]/50 focus:border-[#16865F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16865F]/20"
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-[#102C3A]/75">
              <Ruler className="h-4 w-4 text-[#16865F]" />
              <span>
                {t.quality.showingPrefix}{" "}
                <strong className="text-[#071923]">{filteredInstruments.length}</strong>{" "}
                {t.quality.ofText}{" "}
                <strong className="text-[#071923]">{instrumentsData.length}</strong>{" "}
                {t.quality.instrumentsWord}
              </span>
            </div>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter instruments by category"
          >
            {instrumentCategories.map((category) => {
              const active = selectedCategory === category;
              const label = t.quality.categories[category] ?? category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#071923] text-[#5DE0B0]"
                      : "bg-[#F5F8F6] text-[#102C3A] hover:bg-[#16865F]/12 hover:text-[#16865F]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop & Tablet Table */}
        <div className="mt-6 hidden overflow-hidden rounded-2xl border border-[#102C3A]/12 bg-white shadow-sm md:block">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#102C3A]/10 bg-[#071923] text-xs font-semibold uppercase tracking-wider text-white">
                  <th className="px-5 py-4">{t.quality.cols.no}</th>
                  <th className="px-5 py-4">{t.quality.cols.instrument}</th>
                  <th className="px-5 py-4">{t.quality.cols.category}</th>
                  <th className="px-5 py-4">{t.quality.cols.range}</th>
                  <th className="px-5 py-4">{t.quality.cols.make}</th>
                  <th className="px-5 py-4 text-right">{t.quality.cols.qty}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#102C3A]/10">
                {filteredInstruments.length > 0 ? (
                  filteredInstruments.map((item) => (
                    <tr
                      key={item.no}
                      className="transition hover:bg-[#F5F8F6]/90"
                    >
                      <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#16865F]">
                        {String(item.no).padStart(2, "0")}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-[#071923]">
                        {item.instrument}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-block rounded-full bg-[#16865F]/10 px-2.5 py-0.5 text-xs font-medium text-[#16865F]">
                          {t.quality.categories[item.category] ?? item.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs font-medium text-[#102C3A]">
                        {item.rangeOrSize}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-[#102C3A]">
                        {item.make}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono font-semibold text-[#071923]">
                        {item.qty}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-10 text-center text-sm text-[#102C3A]/70"
                    >
                      {t.quality.emptyText}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card List */}
        <div className="mt-6 grid gap-3 md:hidden">
          {filteredInstruments.map((item) => (
            <div
              key={item.no}
              className="rounded-xl border border-[#102C3A]/12 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#16865F]">
                    #{String(item.no).padStart(2, "0")} •{" "}
                    {t.quality.categories[item.category] ?? item.category}
                  </span>
                  <h3 className="mt-1 font-heading text-base font-bold text-[#071923]">
                    {item.instrument}
                  </h3>
                </div>
                <span className="rounded-lg bg-[#071923] px-2.5 py-1 font-mono text-xs font-semibold text-[#5DE0B0]">
                  {t.quality.cols.qty}: {item.qty}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#102C3A]/10 pt-2.5 text-xs">
                <span className="font-mono font-medium text-[#102C3A]">
                  {item.rangeOrSize}
                </span>
                <span className="font-semibold text-[#16865F]">{item.make}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
