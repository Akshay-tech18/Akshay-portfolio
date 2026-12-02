"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ArcReactor } from "@/components/ui/ArcReactor";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function HudNavbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const ids = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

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
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#050507]/70 backdrop-blur-xl">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#hero"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <ArcReactor size="sm" />
          <span className="font-display text-sm font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
            {SITE_CONFIG.shortHandle}
          </span>
        </a>

        {/* Desktop Glass Navigation */}
        <ul className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.02] px-2 py-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    "relative inline-flex items-center px-3.5 py-1.5 text-xs font-medium transition-colors",
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="glass-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/[0.1] bg-white/[0.06]"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="relative flex items-center gap-3">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="relative z-10 hidden rounded-full border border-red-600/35 bg-red-600/10 px-3.5 py-1.5 text-xs font-medium text-red-200 transition-colors hover:border-red-500/60 hover:bg-red-600/20 sm:inline-flex"
          >
            Get in touch
          </a>

          {/* Constant upside-down hanging Spider-Man anchored under "Get in touch" */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReduced
                ? undefined
                : { rotate: [-1.6, 1.6, -1.6] }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute top-full right-2 z-0 hidden origin-top flex-col items-center select-none lg:flex xl:-right-7"
          >
            <div className="h-7 w-[1px] bg-gradient-to-b from-white/40 via-white/25 to-white/45" />
            <div className="relative -mt-1 h-[132px] w-[68px] drop-shadow-[0_14px_22px_rgba(0,0,0,0.9)]">
              <Image
                src="/images/spiderman-hanging.png"
                alt=""
                fill
                sizes="68px"
                className="object-contain brightness-90 saturate-80"
              />
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-300 transition-colors hover:border-white/20 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/[0.06] bg-[#070709]/95 backdrop-blur-xl md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition-colors",
                        isActive
                          ? "bg-white/[0.06] text-white"
                          : "text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200"
                      )}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
