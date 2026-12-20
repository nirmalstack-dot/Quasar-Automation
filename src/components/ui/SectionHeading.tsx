interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  theme = "light",
  align = "left",
  as = "h2",
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isDark = theme === "dark";
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] ${
          isDark ? "text-[#5DE0B0]" : "text-[#16865F]"
        }`}
      >
        <span className="h-[2px] w-7 bg-[#16865F]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <HeadingTag
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15] ${
          isDark ? "text-white" : "text-[#071923]"
        }`}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-slate-300" : "text-[#102C3A]/80"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
