"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { AccentTone } from "@/data/portfolio";
import { TONE_STYLES } from "@/lib/tones";
import { cn } from "@/lib/utils";

interface HudFrameProps {
  children: ReactNode;
  tone?: AccentTone;
  highlighted?: boolean;
  dimmed?: boolean;
  className?: string;
}

/**
 * Refined frosted obsidian glass panel with delicate specular top edge
 * and subtle pointer-following reflection.
 */
export function HudFrame({
  children,
  tone = "armor-red",
  highlighted = false,
  dimmed = false,
  className,
}: HudFrameProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });
  const styles = TONE_STYLES[tone];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={cn(
        "glass-panel group relative overflow-hidden rounded-2xl border border-white/[0.08] transition-all duration-300 hover:-translate-y-0.5",
        styles.borderHover,
        highlighted &&
          (tone === "stark-gold"
            ? "border-amber-500/45 shadow-[0_0_28px_rgba(212,175,55,0.12)]"
            : "border-red-500/45 shadow-[0_0_28px_rgba(220,38,38,0.12)]"),
        dimmed && "opacity-45",
        className
      )}
    >
      {/* Subtle pointer reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, ${styles.glowRgba}, transparent 48%)`,
        }}
      />

      {/* Quiet glass top hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
