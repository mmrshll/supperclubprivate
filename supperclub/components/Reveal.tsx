"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
  /** Fire slightly before the element enters the viewport */
  threshold?: number;
};

/**
 * Wraps content and reveals it on scroll. Uses CSS classes (.reveal,
 * .reveal-stagger, .is-visible) defined in globals.css. IntersectionObserver
 * fires once and then disconnects — no jitter on re-entry.
 */
export default function Reveal({
  children,
  className = "",
  stagger = false,
  threshold = 0.15,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect prefers-reduced-motion
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -80px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const base = stagger ? "reveal-stagger" : "reveal";

  return (
    <div
      ref={ref}
      className={`${base} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
