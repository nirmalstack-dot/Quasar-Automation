"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Wrench } from "lucide-react";
import { teamData } from "@/data/team";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function TeamSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <section
      id="team"
      className="bg-[#071923] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.team.eyebrow}
          title={t.team.title}
          subtitle={t.team.subtitle}
          theme="dark"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamData.map((member, index) => {
            const experiencePercent = Math.min(
              100,
              Math.max(18, Math.round((member.experienceYears / 18) * 100))
            );
            const localizedRole =
              t.team.roles[member.id as keyof typeof t.team.roles] ?? member.role;
            const localizedExp =
              t.team.expTexts[member.id as keyof typeof t.team.expTexts] ??
              member.experience;

            return (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 transition hover:-translate-y-1 ${
                  member.isLead
                    ? "border-[#5DE0B0]/45 bg-[#102C3A] shadow-[0_18px_40px_-20px_rgba(93,224,176,0.35)]"
                    : "border-white/10 bg-[#102C3A]/70 hover:border-[#5DE0B0]/35"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-heading text-lg font-bold ${
                          member.isLead
                            ? "bg-[#16865F] text-white border border-[#5DE0B0]/50"
                            : "bg-[#071923] text-[#5DE0B0] border border-[#5DE0B0]/25"
                        }`}
                        aria-hidden="true"
                      >
                        {member.initials}
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-white">
                          {member.name}
                        </h3>
                        <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#5DE0B0]">
                          <GraduationCap className="h-3.5 w-3.5" />
                          <span>
                            {t.team.qualificationLabel} {member.qualification}
                          </span>
                        </div>
                      </div>
                    </div>

                    {member.isLead && (
                      <span className="rounded-full bg-[#16865F]/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#5DE0B0] border border-[#5DE0B0]/30">
                        {t.team.proprietorBadge}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#071923]/65 p-3.5 text-sm text-slate-200">
                    <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-[#5DE0B0]" />
                    <span>{localizedRole}</span>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-slate-400">
                      <Award className="h-3.5 w-3.5 text-[#5DE0B0]" />
                      <span>{t.team.experienceLabel}</span>
                    </span>
                    <span className="font-mono font-semibold text-white">
                      {localizedExp}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#071923]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#16865F] to-[#5DE0B0]"
                      style={{ width: `${experiencePercent}%` }}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
