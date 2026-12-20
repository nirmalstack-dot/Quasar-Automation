"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight, Languages } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

const HOME_SECTION_IDS = [
  "home",
  "about",
  "services",
  "machinery",
  "quality",
  "team",
  "contact",
] as const;

const ROUTE_TO_SECTION: Record<string, string> = {
  "/": "home",
  "/about": "about",
  "/services": "services",
  "/machinery": "machinery",
  "/quality": "quality",
  "/team": "team",
  "/contact": "contact",
};

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const t = getTranslations(lang);

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState<string>("home");

  const isHome = pathname === "/";

  const localizedNavItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.machinery, href: "/machinery" },
    { label: t.nav.quality, href: "/quality" },
    { label: t.nav.team, href: "/team" },
    { label: t.nav.contact, href: "/contact" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const observers: IntersectionObserver[] = [];
    HOME_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveHomeSection(id);
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [isHome]);

  const navBackgroundClass =
    !isHome || isScrolled
      ? "bg-[#071923]/95 backdrop-blur-md border-b border-[#5DE0B0]/15 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)]"
      : "bg-[#071923]/45 backdrop-blur-sm border-b border-white/5";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${navBackgroundClass}`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5DE0B0] rounded-lg sm:gap-3"
          >
            <Image
              src={siteConfig.logoPath}
              alt="QUASAR AUTOMATION logo"
              width={40}
              height={40}
              className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10"
              priority
            />
            <div className="min-w-0">
              <span className="block truncate font-heading text-sm font-bold tracking-wider text-white sm:text-base lg:text-lg">
                {t.brand.name}
              </span>
              <span className="block truncate text-[10px] font-medium uppercase tracking-[0.14em] text-[#5DE0B0]">
                {t.brand.specialization}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5"
          >
            {localizedNavItems.map((item) => {
              const targetSection = ROUTE_TO_SECTION[item.href];
              const isActive = isHome
                ? activeHomeSection === targetSection
                : pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
                    isActive
                      ? "text-[#5DE0B0]"
                      : "text-slate-200 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#5DE0B0]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Language Switcher EN / தமிழ் */}
            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center rounded-lg border border-[#5DE0B0]/30 bg-[#102C3A]/85 p-0.5 text-xs"
            >
              <Languages className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-[#5DE0B0] sm:block" />
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`rounded-md px-2 py-1 font-semibold transition cursor-pointer ${
                  lang === "en"
                    ? "bg-[#16865F] text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ta")}
                aria-pressed={lang === "ta"}
                className={`rounded-md px-2 py-1 font-semibold transition cursor-pointer ${
                  lang === "ta"
                    ? "bg-[#16865F] text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                தமிழ்
              </button>
            </div>

            <Link
              href={isHome ? "#contact" : "/contact"}
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#16865F] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white border border-[#5DE0B0]/30 shadow-[0_8px_24px_-8px_rgba(22,134,95,0.65)] transition hover:bg-[#12704F]"
            >
              <span>{t.nav.sendEnquiry}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 p-2.5 text-white transition hover:bg-white/10 xl:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
