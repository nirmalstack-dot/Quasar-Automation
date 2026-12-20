import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "light" | "dark" | "glass";
}

export function Card({
  children,
  className = "",
  variant = "light",
}: CardProps) {
  const variantStyles = {
    light:
      "bg-white border border-[#102C3A]/10 shadow-[0_12px_36px_-18px_rgba(7,25,35,0.2)]",
    dark: "bg-[#102C3A] border border-[#5DE0B0]/15 text-white shadow-[0_16px_44px_-16px_rgba(0,0,0,0.45)]",
    glass: "glass-panel-dark text-white",
  };

  return (
    <div
      className={`rounded-2xl transition-all duration-300 ${variantStyles[variant]} ${className}`}
    >
      {children}
    </div>
  );
}
