"use client";

import { motion } from "framer-motion";
import { HudFrame } from "@/components/ui/HudFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSkillFilter } from "@/components/ui/SkillFilterContext";
import { StageSection } from "@/components/ui/StageSection";
import { ThemeBackdrop } from "@/components/ui/ThemeBackdrop";
import { SKILL_CLUSTERS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  const { activeSkill, setActiveSkill } = useSkillFilter();

  return (
    <StageSection id="skills">
      <ThemeBackdrop variant="spiderman-suit" position="left" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            index="02"
            eyebrow="Skills"
            title="Technical Capabilities"
            subtitle="Hover or select any technology to highlight where it is used in the projects below."
            tone="spider-red"
          />

          {activeSkill && (
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="mb-12 inline-flex w-fit items-center gap-2 rounded-full border border-red-500/35 bg-red-500/10 px-3.5 py-1.5 font-mono text-xs text-red-200 transition-colors hover:bg-red-500/20"
            >
              <span>Filter: {activeSkill}</span>
              <span className="text-zinc-400">×</span>
            </button>
          )}
        </div>

        {/* Spider-Man Suit Red Glass Clusters */}
        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_CLUSTERS.map((cluster, idx) => (
            <motion.div
              key={cluster.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <HudFrame tone="spider-red" className="h-full p-6 sm:p-7">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[11px] tracking-wider text-red-400 uppercase">
                      {cluster.category}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-zinc-100">
                      {cluster.title}
                    </h3>
                  </div>
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                </div>

                <div className="flex flex-wrap gap-2">
                  {cluster.skills.map((skill) => {
                    const isSelected = activeSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onMouseEnter={() => setActiveSkill(skill)}
                        onMouseLeave={() => setActiveSkill(null)}
                        onClick={() =>
                          setActiveSkill(isSelected ? null : skill)
                        }
                        className={cn(
                          "cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition-all duration-200",
                          isSelected
                            ? "border-red-500/55 bg-red-600/20 text-red-100"
                            : "border-white/[0.08] bg-black/35 text-zinc-300 hover:border-red-500/35 hover:text-white"
                        )}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </HudFrame>
            </motion.div>
          ))}
        </div>
      </div>
    </StageSection>
  );
}
