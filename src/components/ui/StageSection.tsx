"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface StageSectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  variant?: "hero" | "middle" | "last";
}

/**
 * Sticky Viewport Crossfade (Option 1):
 * On desktop (md+), each section pins cleanly below the navbar while active,
 * then scales down, blurs softly, and fades out in-place as you scroll into
 * the next section. Mobile falls back to natural vertical flow.
 */
export function StageSection({
  id,
  children,
  className,
  variant = "middle",
}: StageSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isHero = variant === "hero";
  const isLast = variant === "last";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: isHero ? ["start start", "end start"] : ["start end", "end start"],
  });

  const opacityInput = isHero
    ? [0, 0.36, 0.85]
    : isLast
      ? [0.05, 0.36, 1]
      : [0.05, 0.32, 0.56, 0.82];
  const opacityOutput = isHero
    ? [1, 1, 0]
    : isLast
      ? [0, 1, 1]
      : [0, 1, 1, 0];

  const scaleInput = isHero
    ? [0, 0.36, 0.9]
    : isLast
      ? [0.05, 0.36, 1]
      : [0.05, 0.32, 0.56, 0.85];
  const scaleOutput = isHero
    ? [1, 1, 0.89]
    : isLast
      ? [0.92, 1, 1]
      : [0.92, 1, 1, 0.88];

  const yInput = isHero
    ? [0, 0.36, 0.9]
    : isLast
      ? [0.05, 0.36, 1]
      : [0.05, 0.32, 0.56, 0.85];
  const yOutput = isHero
    ? [0, 0, -24]
    : isLast
      ? [44, 0, 0]
      : [48, 0, 0, -24];

  const blurInput = isHero
    ? [0, 0.4, 0.88]
    : isLast
      ? [0.05, 0.36, 1]
      : [0.05, 0.32, 0.56, 0.84];
  const blurOutput = isHero
    ? [0, 0, 10]
    : isLast
      ? [6, 0, 0]
      : [6, 0, 0, 10];

  const opacity = useTransform(scrollYProgress, opacityInput, opacityOutput);
  const scale = useTransform(scrollYProgress, scaleInput, scaleOutput);
  const y = useTransform(scrollYProgress, yInput, yOutput);
  const blurPx = useTransform(scrollYProgress, blurInput, blurOutput);
  const filter = useMotionTemplate`blur(${blurPx}px)`;

  const shouldAnimate = isDesktop && !prefersReduced;

  return (
    <section
      ref={containerRef}
      id={id}
      className={cn(
        "relative scroll-mt-16 overflow-x-clip",
        isHero
          ? "md:min-h-[145vh]"
          : isLast
            ? "md:min-h-[100vh]"
            : "md:min-h-[175vh]",
        className
      )}
    >
      <div className="md:sticky md:top-16 md:flex md:min-h-[calc(100vh-4rem)] md:items-center">
        <motion.div
          style={
            shouldAnimate
              ? {
                  opacity,
                  scale,
                  y,
                  filter,
                }
              : undefined
          }
          className="relative w-full will-change-transform"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
