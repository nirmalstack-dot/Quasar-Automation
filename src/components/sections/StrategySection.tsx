"use client";

import { CheckCircle2, Quote, Factory, PackageCheck } from "lucide-react";
import { companyData } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function StrategySection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <section
      id="strategy"
      className="bg-[#F5F8F6] bg-industrial-grid-light py-16 text-[#102C3A] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.strategy.eyebrow}
          title={t.strategy.title}
          subtitle={t.strategy.subtitle}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-2xl border border-[#102C3A]/12 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="font-heading text-xl font-bold text-[#071923]">
              {t.strategy.pillarsTitle}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {t.strategy.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-3 rounded-xl bg-[#F5F8F6] px-4 py-3 text-sm font-medium text-[#071923]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16865F]" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="rounded-2xl border-l-4 border-[#16865F] bg-[#071923] p-6 text-white shadow-lg sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5DE0B0]">
                <Quote className="h-4 w-4" />
                <span>{t.strategy.policyTitle}</span>
              </div>
              <blockquote className="mt-4 font-heading text-lg font-medium leading-relaxed text-white sm:text-xl">
                “{t.strategy.policyQuote}”
              </blockquote>
            </div>

            <div className="flex-1 rounded-2xl border border-[#102C3A]/12 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#16865F]">
                <Factory className="h-4 w-4" />
                <span>{t.strategy.ordersTitle}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                {companyData.strategy.currentJobOrders.map((client) => (
                  <div
                    key={client.name}
                    className="rounded-xl border border-[#16865F]/25 bg-[#F5F8F6] px-4 py-2.5"
                  >
                    <p className="font-heading text-sm font-bold text-[#071923]">
                      {client.name}
                    </p>
                    <p className="text-xs text-[#16865F]">{client.location}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-3 border-t border-[#102C3A]/10 pt-5 text-sm leading-relaxed text-[#102C3A]/85">
                <PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#16865F]" />
                <p>{t.strategy.operationsSummary}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
