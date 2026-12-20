"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, Phone, FileDown, Languages } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  const { lang, setLang } = useLanguage();
  const t = getTranslations(lang);

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.machinery, href: "/machinery" },
    { label: t.nav.quality, href: "/quality" },
    { label: t.nav.team, href: "/team" },
    { label: t.nav.contact, href: "/contact" },
  ];

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#071923]/80 backdrop-blur-sm xl:hidden"
          onClick={onClose}
        >
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            aria-label="Mobile Navigation"
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-xs flex-col justify-between overflow-y-auto border-l border-[#5DE0B0]/20 bg-[#071923] p-6 text-white shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-heading text-sm font-bold tracking-wider text-white">
                    {t.brand.name}
                  </p>
                  <p className="text-[11px] text-[#5DE0B0]">
                    {t.brand.specialization}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="rounded-lg border border-white/15 p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Language Switch */}
              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#5DE0B0]/20 bg-[#102C3A]/70 px-3 py-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
                  <Languages className="h-4 w-4 text-[#5DE0B0]" />
                  <span>Language / மொழி</span>
                </span>
                <div className="inline-flex rounded-lg bg-[#071923] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setLang("en")}
                    className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                      lang === "en" ? "bg-[#16865F] text-white" : "text-slate-300"
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("ta")}
                    className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                      lang === "ta" ? "bg-[#16865F] text-white" : "text-slate-300"
                    }`}
                  >
                    தமிழ்
                  </button>
                </div>
              </div>

              <ul className="mt-5 space-y-1.5">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                          isActive
                            ? "bg-[#16865F]/25 text-[#5DE0B0] border border-[#5DE0B0]/30"
                            : "text-slate-200 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 opacity-60" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <a
                href={siteConfig.profilePdfPath}
                download
                onClick={() => {
                  trackEvent("download_company_profile", {
                    source: "mobile_menu",
                  });
                  onClose();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#5DE0B0]/35 bg-[#102C3A] px-4 py-2.5 text-sm font-medium text-[#5DE0B0]"
              >
                <FileDown className="h-4 w-4" />
                <span>{t.nav.downloadPdf}</span>
              </a>

              <Link
                href="/contact"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#16865F] px-4 py-3 text-sm font-semibold text-white shadow-lg"
              >
                <span>{t.nav.requestQuote}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <a
                href={siteConfig.business.phones[0].href}
                onClick={() =>
                  trackEvent("click_call", { source: "mobile_menu" })
                }
                className="flex items-center justify-center gap-2 pt-1 text-xs text-slate-300 hover:text-[#5DE0B0]"
              >
                <Phone className="h-3.5 w-3.5 text-[#5DE0B0]" />
                <span>{siteConfig.business.phones[0].display}</span>
              </a>
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
