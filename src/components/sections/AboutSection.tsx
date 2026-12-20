"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, MapPin, UserCheck, Briefcase, ArrowRight } from "lucide-react";
import { companyData } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function AboutSection({ isStandalonePage = false }: { isStandalonePage?: boolean }) {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <section
      id="about"
      className="bg-[#F5F8F6] bg-industrial-grid-light py-16 text-[#102C3A] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <SectionHeading
              eyebrow={t.about.eyebrow}
              title={t.about.title}
              subtitle={t.about.intro}
              as="h2"
            />

            <div className="pt-2">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#16865F]">
                {t.about.expHeading}
              </h3>
              <p className="mt-1 text-sm text-[#102C3A]/75">{t.about.expSub}</p>

              <ol className="mt-5 space-y-3 border-l-2 border-[#16865F]/35 pl-5">
                {companyData.overview.previousExperience.map((exp, index) => (
                  <li key={exp.company} className="relative">
                    <span
                      className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-[#16865F] bg-[#F5F8F6]"
                      aria-hidden="true"
                    />
                    <div className="rounded-xl border border-[#102C3A]/10 bg-white px-4 py-3 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-heading text-sm font-semibold text-[#071923]">
                          {exp.company}
                        </span>
                        <span className="rounded-full bg-[#16865F]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#16865F]">
                          {exp.region}
                        </span>
                      </div>
                      <span className="mt-0.5 block text-[11px] text-[#102C3A]/60">
                        {t.about.expRecordPrefix} 0{index + 1}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {!isStandalonePage && (
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#16865F] hover:text-[#102C3A] transition"
                >
                  <span>{t.about.readMore}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#102C3A] hover:text-[#16865F] transition"
                >
                  <span>{t.about.meetTeam}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <Card variant="dark" className="overflow-hidden border-[#16865F]/30">
              <div className="border-b border-white/10 bg-[#071923] px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5DE0B0]">
                  {t.about.cardEyebrow}
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-white">
                  {companyData.overview.businessName}
                </h3>
              </div>

              <div className="divide-y divide-white/10 px-6">
                <div className="flex items-start gap-4 py-4">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5DE0B0]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      {t.about.labels.businessName}
                    </p>
                    <p className="mt-0.5 font-semibold text-white">
                      {companyData.overview.businessName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#5DE0B0]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      {t.about.labels.proprietor}
                    </p>
                    <p className="mt-0.5 font-semibold text-white">
                      {companyData.overview.proprietor}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#5DE0B0]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      {t.about.labels.location}
                    </p>
                    <p className="mt-0.5 font-semibold text-white">
                      {companyData.overview.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-[#5DE0B0]" />
                  <div className="w-full">
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      {t.about.labels.previousExperience}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-200">
                      {companyData.overview.previousExperience.map((item) => (
                        <li key={item.company} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5DE0B0]" />
                          <span>{item.company}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#071923]/70 px-6 py-4">
                <span className="text-xs text-slate-300">
                  {t.about.cardFooterNote}
                </span>
                <Link
                  href="/machinery"
                  className="text-xs font-semibold text-[#5DE0B0] hover:underline"
                >
                  {t.about.inspectMachinery}
                </Link>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
