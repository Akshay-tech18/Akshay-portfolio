"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { HudFrame } from "@/components/ui/HudFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSkillFilter } from "@/components/ui/SkillFilterContext";
import { StageSection } from "@/components/ui/StageSection";
import { ThemeBackdrop } from "@/components/ui/ThemeBackdrop";
import { PROJECTS } from "@/data/portfolio";
import { TONE_STYLES } from "@/lib/tones";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const { activeSkill } = useSkillFilter();

  return (
    <StageSection id="projects">
      <ThemeBackdrop variant="ironman-mark6" position="left" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-5">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Featured Projects"
          tone="armor-red"
          compact
        />

        {/* Compact 2x2 Grid so all 4 projects fit cleanly in one viewport */}
        <div className="grid gap-4 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const styles = TONE_STYLES[project.tone];
            const matchesSkill = activeSkill
              ? project.stack.includes(activeSkill)
              : false;
            const isDimmed = Boolean(activeSkill && !matchesSkill);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <HudFrame
                  tone={project.tone}
                  highlighted={matchesSkill}
                  dimmed={isDimmed}
                  className="flex h-full flex-col p-4 sm:p-5"
                >
                  <div className="flex h-full flex-col">
                    {/* Top Row: Index + Title on left, GitHub CTA on right */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "font-mono text-[11px] tracking-wider",
                              styles.text
                            )}
                          >
                            {project.index}
                          </span>
                          <h3 className="truncate font-display text-lg font-semibold tracking-tight text-zinc-50 sm:text-xl">
                            {project.title}
                          </h3>
                        </div>
                        <p className="mt-0.5 truncate text-xs font-medium text-zinc-400">
                          {project.subtitle}
                        </p>
                      </div>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-all duration-200",
                          styles.buttonHover
                        )}
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>

                    {/* Concise Description */}
                    <p className="mt-2.5 text-[13px] leading-snug text-zinc-300">
                      {project.description}
                    </p>

                    {/* Compact Tech Stack */}
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-3.5">
                      {project.stack.map((tech) => {
                        const isTechActive = activeSkill === tech;
                        return (
                          <span
                            key={tech}
                            className={cn(
                              "rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors",
                              isTechActive
                                ? styles.badge
                                : "border-white/[0.07] bg-white/[0.02] text-zinc-300"
                            )}
                          >
                            {tech}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </HudFrame>
              </motion.article>
            );
          })}
        </div>
      </div>
    </StageSection>
  );
}
