"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

type CtaPageKey = "about" | "services" | "machinery" | "quality" | "team";

interface PageCtaStripProps {
  pageKey: CtaPageKey;
  primaryHref: string;
  secondaryHref?: string;
}

export function PageCtaStrip({
  pageKey,
  primaryHref,
  secondaryHref,
}: PageCtaStripProps) {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const pageCopy = t.pages[pageKey];

  return (
    <section className="border-t border-white/10 bg-[#071923] py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="font-heading text-xl font-bold">{pageCopy.ctaTitle}</h2>
          <p className="mt-1 text-sm text-slate-300">{pageCopy.ctaSub}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="inline-flex items-center gap-2 rounded-xl bg-[#16865F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#12704F]"
          >
            <span>{pageCopy.ctaPrimary}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          {secondaryHref && "ctaSecondary" in pageCopy && (
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 rounded-xl border border-[#5DE0B0]/35 px-5 py-2.5 text-sm font-semibold text-[#5DE0B0] transition hover:bg-[#16865F]/20"
            >
              <span>{pageCopy.ctaSecondary}</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
