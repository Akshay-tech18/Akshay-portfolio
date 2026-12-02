"use client";

import { motion } from "framer-motion";
import { Cpu, Gauge, GraduationCap, MapPin } from "lucide-react";
import { HudFrame } from "@/components/ui/HudFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StageSection } from "@/components/ui/StageSection";
import { ThemeBackdrop } from "@/components/ui/ThemeBackdrop";
import { SITE_CONFIG } from "@/data/portfolio";

const PROFILE_HIGHLIGHTS = [
  {
    label: "Education",
    value: SITE_CONFIG.education.degree,
    meta: `${SITE_CONFIG.education.institution} (${SITE_CONFIG.education.period})`,
    Icon: GraduationCap,
  },
  {
    label: "Academic Standing",
    value: `${SITE_CONFIG.education.cgpa} CGPA`,
    meta: "B.E. CSE (Data Science)",
    Icon: Gauge,
  },
  {
    label: "Primary Focus",
    value: "Backend & RAG Systems",
    meta: "Node.js · LangChain · LangGraph",
    Icon: Cpu,
  },
];

export function AboutSection() {
  return (
    <StageSection id="about">
      <ThemeBackdrop variant="ironman-helmet" position="right" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-10">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Engineering Real-World Systems"
          subtitle="Backend architecture and applied AI engineering from Bengaluru."
          tone="stark-gold"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative Glass Panel (Iron Man Gold Theme) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <HudFrame tone="stark-gold" className="h-full p-7 sm:p-8">
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-4">
                <span className="font-mono text-xs tracking-wider text-amber-400">
                  Background
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" />
                  {SITE_CONFIG.location}
                </span>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-zinc-300">
                <p>
                  I&apos;m a backend-focused developer based in{" "}
                  <span className="text-zinc-100">{SITE_CONFIG.location}</span>,
                  passionate about building practical, real-world software. My
                  work centers on designing reliable server architectures with{" "}
                  <span className="text-zinc-100">Node.js</span>,{" "}
                  <span className="text-zinc-100">Express</span>, and{" "}
                  <span className="text-zinc-100">PostgreSQL</span>, alongside
                  retrieval-augmented generation pipelines powered by{" "}
                  <span className="text-amber-300">LangChain</span> and{" "}
                  <span className="text-amber-300">LangGraph</span>.
                </p>

                <p>
                  Currently pursuing my{" "}
                  <span className="text-zinc-100">
                    {SITE_CONFIG.education.degree}
                  </span>{" "}
                  at{" "}
                  <span className="text-zinc-100">
                    {SITE_CONFIG.education.institution}
                  </span>{" "}
                  ({SITE_CONFIG.education.period}) with a{" "}
                  <span className="font-semibold text-amber-400">
                    {SITE_CONFIG.education.cgpa} CGPA
                  </span>
                  , I focus on turning complex data and LLM workflows into fast,
                  dependable systems.
                </p>
              </div>
            </HudFrame>
          </motion.div>

          {/* Stark Gold Highlight Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {PROFILE_HIGHLIGHTS.map(({ label, value, meta, Icon }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
              >
                <HudFrame tone="stark-gold" className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10">
                      <Icon className="h-5 w-5 text-amber-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-zinc-500">
                        {label}
                      </div>
                      <div className="mt-1 font-display text-base font-semibold text-zinc-100">
                        {value}
                      </div>
                      <div className="mt-0.5 text-sm text-zinc-400">{meta}</div>
                    </div>
                  </div>
                </HudFrame>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </StageSection>
  );
}
