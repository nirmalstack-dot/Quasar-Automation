"use client";

import {
  MapPin,
  Phone,
  Mail,
  FileText,
  Landmark,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function ContactSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  const primaryWhatsappUrl = `https://wa.me/${siteConfig.business.phones[0].whatsapp}?text=${encodeURIComponent(
    "Hello QUASAR AUTOMATION, I would like to enquire about CNC / VMC machining job work."
  )}`;

  return (
    <section
      id="contact"
      className="bg-white py-16 text-[#102C3A] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#102C3A]/12 bg-[#071923] p-6 text-white shadow-lg sm:p-7">
              <h3 className="font-heading text-lg font-bold text-white">
                {t.contact.cardTitle}
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                {t.contact.proprietorLabel} {siteConfig.business.proprietor}
              </p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#5DE0B0]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {t.contact.addressLabel}
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-200">
                      {siteConfig.business.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#5DE0B0]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {t.contact.mobileLabel}
                    </p>
                    <div className="mt-1 flex flex-col gap-1.5">
                      {siteConfig.business.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          onClick={() =>
                            trackEvent("click_call", {
                              source: "contact_section",
                              phone: phone.display,
                            })
                          }
                          className="font-medium text-white transition hover:text-[#5DE0B0]"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#5DE0B0]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {t.contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${siteConfig.business.email}`}
                      onClick={() =>
                        trackEvent("click_email", { source: "contact_section" })
                      }
                      className="mt-1 block break-all font-medium text-white transition hover:text-[#5DE0B0]"
                    >
                      {siteConfig.business.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#5DE0B0]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {t.contact.gstLabel}
                    </p>
                    <p className="mt-1 font-mono font-semibold text-white">
                      {siteConfig.business.gst}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-[#5DE0B0]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {t.contact.bankLabel}
                    </p>
                    <p className="mt-1 font-medium text-slate-200">
                      {siteConfig.business.bank}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <a
                  href={primaryWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("click_whatsapp", { source: "contact_section" })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16865F] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#12704F]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>

                <a
                  href={siteConfig.business.address.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#5DE0B0]/35 bg-[#102C3A] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#5DE0B0] transition hover:bg-[#16865F]/20 hover:text-white"
                >
                  <span>{t.contact.mapsBtn}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#102C3A]/12 bg-[#F5F8F6] shadow-sm">
              <iframe
                title="QUASAR AUTOMATION N.G.G.O. Colony Industrial Area Coimbatore Location"
                src="https://maps.google.com/maps?q=N.G.G.O.%20Colony%20Coimbatore%20641022&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-60 w-full border-0"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#102C3A]/12 bg-white p-6 shadow-[0_14px_40px_-20px_rgba(7,25,35,0.22)] sm:p-8">
              <h3 className="font-heading text-xl font-bold text-[#071923]">
                {t.contact.formTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#102C3A]/75">
                {t.contact.formSub}
              </p>

              <div className="mt-6">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
