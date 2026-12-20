import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#071923] px-4 pt-28 pb-20 text-white">
      <div className="max-w-xl rounded-2xl border border-[#5DE0B0]/25 bg-[#102C3A]/80 p-8 text-center shadow-2xl sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#16865F]/20 text-[#5DE0B0]">
          <Compass className="h-7 w-7" />
        </div>
        <p className="mt-5 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-[#5DE0B0]">
          Error 404
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          The page you requested does not exist or has moved. Explore QUASAR
          AUTOMATION&apos;s precision CNC &amp; VMC services, machinery gallery,
          or contact details below.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#16865F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#12704F]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/machinery"
            className="rounded-xl border border-[#5DE0B0]/35 px-5 py-3 text-sm font-semibold text-[#5DE0B0] transition hover:bg-[#16865F]/20"
          >
            View Machinery
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
