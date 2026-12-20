"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { MachineItem } from "@/data/machines";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

interface ImageLightboxProps {
  machine: MachineItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ImageLightbox({
  machine,
  onClose,
  onPrev,
  onNext,
}: ImageLightboxProps) {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  useEffect(() => {
    if (!machine) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [machine, onClose, onPrev, onNext]);

  if (!machine) return null;

  const localizedMachine = t.machinery.items.find((m) => m.id === machine.id);
  const category = localizedMachine?.category ?? machine.category;
  const shortRole = localizedMachine?.shortRole ?? machine.shortRole;
  const highlights = localizedMachine?.highlights ?? machine.highlights;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071923]/92 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${machine.name} machinery preview`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#5DE0B0]/25 bg-[#0d2431] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5DE0B0]">
              {category}
            </p>
            <h3 className="text-lg font-bold text-white sm:text-xl">
              {machine.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close machinery lightbox"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-200 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex min-h-[280px] max-h-[60vh] items-center justify-center bg-white p-6">
          <Image
            src={machine.image}
            alt={machine.alt}
            width={machine.width}
            height={machine.height}
            className="max-h-[52vh] w-auto object-contain"
            priority
          />
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous equipment"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#102C3A]/15 bg-[#071923]/80 p-2.5 text-white shadow-lg transition hover:bg-[#16865F] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next equipment"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#102C3A]/15 bg-[#071923]/80 p-2.5 text-white shadow-lg transition hover:bg-[#16865F] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-4 border-t border-white/10 bg-[#071923] px-6 py-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-300">{shortRole}</p>
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#5DE0B0]">
              <Maximize2 className="h-3.5 w-3.5 shrink-0" />
              <span>{t.machinery.lightboxNote}</span>
            </div>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-200 sm:text-sm">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5DE0B0]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
