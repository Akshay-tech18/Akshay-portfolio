import type { AccentTone } from "@/data/portfolio";

export interface ToneStyle {
  badge: string;
  borderHover: string;
  glowRgba: string;
  text: string;
  rule: string;
  buttonHover: string;
}

/**
 * Restrained 3-tone palette:
 * - spider-red: Spider-Man suit crimson (#E11D48 / #DC2626)
 * - armor-red: Iron Man deep candy-apple armor red (#B91C1C / #991B1B)
 * - stark-gold: Tony Stark brushed gold (#D4AF37 / #F59E0B)
 */
export const TONE_STYLES: Record<AccentTone, ToneStyle> = {
  "spider-red": {
    badge: "border-red-500/30 bg-red-500/10 text-red-300",
    borderHover: "hover:border-red-500/35",
    glowRgba: "rgba(220, 38, 38, 0.08)",
    text: "text-red-400",
    rule: "from-red-600/70 via-red-500/25 to-transparent",
    buttonHover: "hover:border-red-500/45 hover:text-red-200 hover:bg-red-500/10",
  },
  "armor-red": {
    badge: "border-red-800/50 bg-red-950/40 text-red-200",
    borderHover: "hover:border-red-700/45",
    glowRgba: "rgba(185, 28, 28, 0.09)",
    text: "text-red-400",
    rule: "from-red-700/70 via-red-800/25 to-transparent",
    buttonHover: "hover:border-red-600/45 hover:text-red-200 hover:bg-red-900/25",
  },
  "stark-gold": {
    badge: "border-amber-500/30 bg-amber-500/10 text-amber-200",
    borderHover: "hover:border-amber-500/35",
    glowRgba: "rgba(212, 175, 55, 0.08)",
    text: "text-amber-400",
    rule: "from-amber-500/65 via-amber-500/20 to-transparent",
    buttonHover: "hover:border-amber-500/45 hover:text-amber-200 hover:bg-amber-500/10",
  },
};
