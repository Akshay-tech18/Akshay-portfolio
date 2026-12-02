"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type HeroTheme = "spiderman" | "ironman";

const SECTION_THEMES: Record<string, HeroTheme> = {
  hero: "spiderman",
  about: "ironman",
  skills: "spiderman",
  projects: "ironman",
  credentials: "ironman",
  contact: "spiderman",
};

const ALL_SECTIONS = [
  { id: "hero", label: "Home" },
  ...NAV_ITEMS,
];

/**
 * Dynamically shifts the subtle full-viewport ambient lighting between
 * Spider-Man Suit Red and Iron Man Stark Gold as the user scrolls,
 * paired with a minimal right-edge depth-stage progress indicator.
 */
export function DynamicAmbientLayer() {
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    const sections = ALL_SECTIONS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -35% 0px", threshold: [0.1, 0.35, 0.65] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const activeTheme: HeroTheme = SECTION_THEMES[activeId] ?? "spiderman";

  return (
    <>
      {/* Smoothly morphing atmospheric tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] transition-opacity duration-700"
      >
        {/* Spider-Man red atmospheric wash */}
        <div
          className={cn(
            "absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_18%_22%,rgba(220,38,38,0.13)_0%,transparent_70%),radial-gradient(ellipse_55%_45%_at_85%_78%,rgba(153,27,27,0.09)_0%,transparent_68%)] transition-opacity duration-700",
            activeTheme === "spiderman" ? "opacity-100" : "opacity-0"
          )}
        />
        {/* Iron Man warm gold + deep armor crimson atmospheric wash */}
        <div
          className={cn(
            "absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_82%_20%,rgba(212,175,55,0.11)_0%,transparent_68%),radial-gradient(ellipse_55%_45%_at_18%_78%,rgba(153,27,27,0.10)_0%,transparent_68%)] transition-opacity duration-700",
            activeTheme === "ironman" ? "opacity-100" : "opacity-0"
          )}
        />
      </div>

      {/* Minimalist right-edge depth-deck indicator */}
      <aside
        aria-label="Section progress"
        className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {ALL_SECTIONS.map((item, idx) => {
          const isActive = activeId === item.id;
          const isIronMan = SECTION_THEMES[item.id] === "ironman";

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={`Jump to ${item.label}`}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={cn(
                  "font-mono text-[10px] tracking-wider transition-all duration-300",
                  isActive
                    ? isIronMan
                      ? "translate-x-0 text-amber-400 opacity-100"
                      : "translate-x-0 text-red-400 opacity-100"
                    : "translate-x-1 text-zinc-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                )}
              >
                0{idx + 1} · {item.label}
              </span>
              <span
                className={cn(
                  "block rounded-full transition-all duration-300",
                  isActive
                    ? isIronMan
                      ? "h-6 w-1.5 bg-amber-400 shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                      : "h-6 w-1.5 bg-red-500 shadow-[0_0_10px_rgba(220,38,38,0.5)]"
                    : "h-1.5 w-1.5 bg-zinc-700 group-hover:bg-zinc-400"
                )}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
