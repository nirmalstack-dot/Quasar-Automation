"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  FileDown,
  MessageSquare,
  Sparkles,
  Box,
} from "lucide-react";
import { CncHeroCanvasWrapper } from "@/components/three/CncHeroCanvasWrapper";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function HeroSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#071923] pt-24 pb-16 text-white sm:pt-28"
    >
      {/* Subtle Blueprint Grid + Ambient Glow */}
      <div className="bg-industrial-grid absolute inset-0 opacity-55" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#16865F]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#5DE0B0]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Clear, Unobstructed Typography & Actions */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#5DE0B0]/35 bg-[#102C3A]/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DE0B0] backdrop-blur-md sm:text-xs"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>{t.hero.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className={`mt-5 font-heading font-bold tracking-tight text-white ${
                lang === "ta"
                  ? "text-3xl leading-[1.2] sm:text-4xl lg:text-[2.95rem]"
                  : "text-3xl leading-[1.08] sm:text-5xl lg:text-[3.45rem]"
              }`}
            >
              {t.hero.headlineLine1}
              <span className="mt-1.5 block text-[#5DE0B0]">
                {t.hero.headlineLine2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              {t.hero.supporting}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16865F] px-6 py-3.5 text-sm font-semibold text-white border border-[#5DE0B0]/35 shadow-[0_12px_32px_-10px_rgba(22,134,95,0.7)] transition hover:bg-[#12704F]"
              >
                <span>{t.hero.ctaCapabilities}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#5DE0B0]/45 bg-[#102C3A]/80 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#5DE0B0] hover:bg-[#16865F]/20"
              >
                <MessageSquare className="h-4 w-4 text-[#5DE0B0]" />
                <span>{t.hero.ctaContact}</span>
              </Link>

              <a
                href={siteConfig.profilePdfPath}
                download
                onClick={() =>
                  trackEvent("download_company_profile", { source: "hero" })
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-200 transition hover:border-[#5DE0B0]/35 hover:text-[#5DE0B0]"
              >
                <FileDown className="h-4 w-4 text-[#5DE0B0]" />
                <span>{t.hero.ctaPdf}</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-slate-300"
            >
              <div>
                <span className="text-slate-400">{t.hero.taglineLabel} </span>
                <span className="font-medium text-white">{t.brand.tagline}</span>
              </div>
              <div className="hidden h-3.5 w-px bg-white/15 sm:block" />
              <Link
                href="/machinery"
                className="font-medium text-[#5DE0B0] underline underline-offset-4 hover:text-white"
              >
                {t.hero.viewPhotos}
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Dedicated Interactive 3D CNC Viewport Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#5DE0B0]/25 bg-gradient-to-b from-[#102C3A]/85 to-[#071923] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.75)]">
              {/* Futuristic CAD Corner Accents */}
              <span className="pointer-events-none absolute left-4 top-4 z-20 h-4 w-4 border-l-2 border-t-2 border-[#5DE0B0]/70" />
              <span className="pointer-events-none absolute right-4 top-4 z-20 h-4 w-4 border-r-2 border-t-2 border-[#5DE0B0]/70" />
              <span className="pointer-events-none absolute bottom-4 left-4 z-20 h-4 w-4 border-b-2 border-l-2 border-[#5DE0B0]/70" />
              <span className="pointer-events-none absolute bottom-4 right-4 z-20 h-4 w-4 border-b-2 border-r-2 border-[#5DE0B0]/70" />

              {/* Top Telemetry Strip */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#071923]/75 px-5 py-3 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Box className="h-4 w-4 text-[#5DE0B0]" />
                  <span className="text-xs font-semibold tracking-wide text-white">
                    {t.hero.hudTitle}
                  </span>
                </div>
                <span className="rounded-full border border-[#5DE0B0]/30 bg-[#16865F]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#5DE0B0]">
                  3D VMC • 4TH AXIS
                </span>
              </div>

              {/* 3D Canvas Stage */}
              <div className="h-[310px] w-full sm:h-[400px] lg:h-[470px]">
                <CncHeroCanvasWrapper />
              </div>

              {/* Bottom Info Strip */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#071923]/80 px-5 py-3 text-[11px] text-slate-300 backdrop-blur-md">
                <span>{t.hero.visualNote}</span>
                <span className="font-mono text-[#5DE0B0]">{t.hero.hudSub}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#stats"
        aria-label={t.hero.scroll}
        className="absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-300 transition hover:text-[#5DE0B0] sm:flex"
      >
        <span>{t.hero.scroll}</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#5DE0B0]" />
      </a>
    </section>
  );
}
