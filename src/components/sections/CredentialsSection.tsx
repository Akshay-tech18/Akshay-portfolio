"use client";

import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { HudFrame } from "@/components/ui/HudFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StageSection } from "@/components/ui/StageSection";
import { ThemeBackdrop } from "@/components/ui/ThemeBackdrop";
import { CREDENTIALS } from "@/data/portfolio";

export function CredentialsSection() {
  return (
    <StageSection id="credentials">
      <ThemeBackdrop variant="ironman-standing" position="right" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-10">
        <SectionHeader
          index="04"
          eyebrow="Recognition"
          title="Certifications & Achievements"
          subtitle="Verified enterprise certification and competitive AI engineering recognition."
          tone="stark-gold"
        />

        {/* Iron Man Brushed Gold Glass Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {CREDENTIALS.map((item, idx) => {
            const Icon = item.kind === "Certification" ? Award : Trophy;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
              >
                <HudFrame tone="stark-gold" className="h-full p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10">
                        <Icon className="h-5 w-5 text-amber-400" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-amber-400">
                          {item.kind}
                        </span>
                        <div className="mt-0.5 text-xs text-zinc-400">
                          {item.issuer}
                          {item.year ? ` · ${item.year}` : ""}
                        </div>
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-zinc-50">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </HudFrame>
              </motion.div>
            );
          })}
        </div>
      </div>
    </StageSection>
  );
}
