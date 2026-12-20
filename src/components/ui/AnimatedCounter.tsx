"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
}

export function AnimatedCounter({ value, suffix = "" }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el || hasAnimated.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    const counter = { current: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        current: value,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onStart: () => {
          hasAnimated.current = true;
          setDisplayValue(0);
        },
        onUpdate: () => {
          setDisplayValue(Math.round(counter.current));
        },
        onComplete: () => {
          setDisplayValue(value);
        },
      });
    }, elRef);

    return () => ctx.revert();
  }, [value]);

  return (
    <span ref={elRef} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}
