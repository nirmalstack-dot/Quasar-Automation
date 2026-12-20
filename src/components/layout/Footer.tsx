"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Phone, Mail, MapPin, FileDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function Footer() {
  const { lang } = useLanguage();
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#5DE0B0]/15 bg-[#071923] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Introduction */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={siteConfig.logoPath}
                alt="QUASAR AUTOMATION logo"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <div>
                <p className="font-heading text-base font-bold tracking-wider text-white">
                  {t.brand.name}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-widest text-[#5DE0B0]">
                  {t.brand.specialization}
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              {t.footer.intro}
            </p>
            <a
              href={siteConfig.profilePdfPath}
              download
              onClick={() =>
                trackEvent("download_company_profile", { source: "footer" })
              }
              className="inline-flex items-center gap-2 rounded-lg border border-[#5DE0B0]/30 bg-[#102C3A] px-3.5 py-2 text-xs font-semibold text-[#5DE0B0] transition hover:bg-[#16865F] hover:text-white"
            >
              <FileDown className="h-4 w-4" />
              <span>{t.nav.downloadPdf}</span>
            </a>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickNav}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition hover:text-[#5DE0B0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.services}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicesData.map((service, idx) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-slate-400 transition hover:text-[#5DE0B0]"
                  >
                    {t.services.items[idx]?.title ?? service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & GST */}
          <div className="space-y-3.5">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.contactDetails}
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-400">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5DE0B0]" />
              <span>{siteConfig.business.address.full}</span>
            </div>
            <div className="space-y-1.5 text-sm">
              {siteConfig.business.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  onClick={() =>
                    trackEvent("click_call", {
                      source: "footer",
                      phone: phone.display,
                    })
                  }
                  className="flex items-center gap-2.5 text-slate-300 transition hover:text-[#5DE0B0]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#5DE0B0]" />
                  <span>{phone.display}</span>
                </a>
              ))}
              <a
                href={`mailto:${siteConfig.business.email}`}
                onClick={() =>
                  trackEvent("click_email", { source: "footer" })
                }
                className="flex items-center gap-2.5 text-slate-300 transition hover:text-[#5DE0B0]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#5DE0B0]" />
                <span className="break-all">{siteConfig.business.email}</span>
              </a>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#102C3A]/60 px-3 py-2 text-xs">
              <span className="text-slate-400">{t.footer.gstLabel} </span>
              <span className="font-mono font-semibold text-white">
                {siteConfig.business.gst}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.brand.name}. {t.footer.copyrightSuffix}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t.footer.backToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#5DE0B0]/30 bg-[#102C3A] px-3.5 py-2 text-xs font-medium text-[#5DE0B0] transition hover:bg-[#16865F] hover:text-white cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{t.footer.backToTop}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
