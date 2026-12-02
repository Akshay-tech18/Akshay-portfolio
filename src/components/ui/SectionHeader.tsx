"use client";

import { motion } from "framer-motion";
import type { AccentTone } from "@/data/portfolio";
import { TONE_STYLES } from "@/lib/tones";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: AccentTone;
  compact?: boolean;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  tone = "spider-red",
  compact = false,
}: SectionHeaderProps) {
  const styles = TONE_STYLES[tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={compact ? "mb-5 md:mb-6" : "mb-8 md:mb-10"}
    >
      <div
        className={cn(
          "flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] uppercase",
          compact ? "mb-2" : "mb-3"
        )}
      >
        <span className={styles.text}>{index}</span>
        <span className="text-zinc-600">/</span>
        <span className="text-zinc-400">{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {subtitle}
        </p>
      )}

      <div
        className={cn(
          "h-[1px] w-full max-w-sm bg-gradient-to-r",
          compact ? "mt-3.5" : "mt-5",
          styles.rule
        )}
      />
    </motion.div>
  );
}
