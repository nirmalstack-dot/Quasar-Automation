"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

type PageKey = "about" | "services" | "machinery" | "quality" | "team" | "contact";

interface PageBannerProps {
  pageKey: PageKey;
  eyebrow: string;
  title: string;
  description: string;
  currentLabel: string;
}

export function PageBanner({
  pageKey,
  eyebrow,
  title,
  description,
  currentLabel,
}: PageBannerProps) {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const localizedPage = t.pages[pageKey];

  const navLabelMap: Record<PageKey, string> = {
    about: t.nav.about,
    services: t.nav.services,
    machinery: t.nav.machinery,
    quality: t.nav.quality,
    team: t.nav.team,
    contact: t.nav.contact,
  };

  return (
    <section className="relative overflow-hidden bg-[#071923] pt-32 pb-16 text-white sm:pt-36 sm:pb-20">
      <div className="bg-industrial-grid absolute inset-0 opacity-70" />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#16865F]/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <li className="inline-flex items-center gap-1.5">
              <Link href="/" className="hover:text-[#5DE0B0] transition">
                {t.nav.home}
              </Link>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-[#5DE0B0]/70" />
              <span className="font-medium text-[#5DE0B0]">
                {lang === "ta" ? navLabelMap[pageKey] : currentLabel}
              </span>
            </li>
          </ol>
        </nav>

        <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#5DE0B0]">
          <span className="h-[2px] w-7 bg-[#16865F]" aria-hidden="true" />
          <span>{lang === "ta" ? localizedPage.eyebrow : eyebrow}</span>
        </div>

        <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {lang === "ta" ? localizedPage.title : title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {lang === "ta" ? localizedPage.description : description}
        </p>
      </div>
    </section>
  );
}
