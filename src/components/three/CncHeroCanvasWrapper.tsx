"use client";

import dynamic from "next/dynamic";

const CncHeroScene = dynamic(
  () => import("@/components/three/CncHeroScene"),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-full w-full rounded-2xl bg-[#0b202b] bg-industrial-grid"
        aria-hidden="true"
      />
    ),
  }
);

export function CncHeroCanvasWrapper() {
  return <CncHeroScene />;
}
