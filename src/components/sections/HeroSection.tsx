"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { ArcReactor } from "@/components/ui/ArcReactor";
import { StageSection } from "@/components/ui/StageSection";
import { SITE_CONFIG } from "@/data/portfolio";

const HERO_SOCIALS = [
  { label: "GitHub", href: SITE_CONFIG.social.github, Icon: Github },
  { label: "LinkedIn", href: SITE_CONFIG.social.linkedin, Icon: Linkedin },
  { label: "LeetCode", href: SITE_CONFIG.social.leetcode, Icon: Code2 },
  { label: "Email", href: `mailto:${SITE_CONFIG.email}`, Icon: Mail },
];

export function HeroSection() {
  return (
    <StageSection id="hero" variant="hero">
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 md:py-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Intro & Actions (Spider-Man Suit Red Theme) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-red-500" />
            <span className="text-xs font-medium text-zinc-300">
              {SITE_CONFIG.location}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
            {SITE_CONFIG.name}
          </h1>

          <p className="mt-4 font-display text-xl font-medium tracking-tight text-red-500 sm:text-2xl">
            {SITE_CONFIG.role}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {SITE_CONFIG.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-medium text-white shadow-[0_8px_30px_rgba(220,38,38,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-500"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]"
            >
              <span>Contact</span>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-white/[0.06] pt-6">
            {HERO_SOCIALS.map(({ label, href, Icon }) => {
              const isExternal = href.startsWith("http");
              return (
                <a
                  key={label}
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-2 text-xs text-zinc-300 backdrop-blur-md transition-colors hover:border-red-500/40 hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5 text-red-400" />
                  <span>{label}</span>
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Right: Minimalist Frosted Glass Architecture Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="glass-panel relative flex w-full max-w-sm flex-col items-center rounded-3xl border border-white/[0.08] p-8">
            <ArcReactor size="lg" />

            <div className="mt-6 grid w-full grid-cols-2 gap-3 border-t border-white/[0.07] pt-5">
              <div className="rounded-xl border border-white/[0.06] bg-black/30 px-3.5 py-2.5">
                <div className="text-[11px] text-zinc-500">Backend</div>
                <div className="mt-0.5 font-mono text-xs text-zinc-200">
                  Node.js · Postgres
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-black/30 px-3.5 py-2.5">
                <div className="text-[11px] text-zinc-500">AI Systems</div>
                <div className="mt-0.5 font-mono text-xs text-zinc-200">
                  RAG · LangGraph
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </StageSection>
  );
}
