"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { HudFrame } from "@/components/ui/HudFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StageSection } from "@/components/ui/StageSection";
import { ThemeBackdrop } from "@/components/ui/ThemeBackdrop";
import { SITE_CONFIG } from "@/data/portfolio";

const SOCIAL_CARDS = [
  {
    name: "GitHub",
    handle: "@Akshay-tech18",
    href: SITE_CONFIG.social.github,
    Icon: Github,
  },
  {
    name: "LinkedIn",
    handle: "Akshay Ravindra Paradeshi",
    href: SITE_CONFIG.social.linkedin,
    Icon: Linkedin,
  },
  {
    name: "LeetCode",
    handle: "@Akshay_7001",
    href: SITE_CONFIG.social.leetcode,
    Icon: Code2,
  },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <StageSection id="contact" variant="last">
      <ThemeBackdrop variant="spiderman-black" position="left" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-10">
        <SectionHeader
          index="05"
          eyebrow="Contact"
          title="Let’s Connect"
          subtitle="Open to backend engineering roles, applied AI systems, and collaborative builds."
          tone="spider-red"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <HudFrame tone="spider-red" className="p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-red-400" />
                  <span>{SITE_CONFIG.location}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-zinc-50 sm:text-3xl">
                  Get in touch directly
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Send an email directly or explore my repositories and coding
                  profiles across GitHub, LinkedIn, and LeetCode.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-red-600 px-5 py-3 text-xs font-medium text-white shadow-[0_8px_28px_rgba(220,38,38,0.28)] transition-all hover:-translate-y-0.5 hover:bg-red-500"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-xs font-medium text-zinc-200 transition-colors hover:border-red-500/40 hover:bg-white/[0.06]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-red-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-zinc-400" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                {SOCIAL_CARDS.map(({ name, handle, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-black/35 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-red-500/35"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-red-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-display text-sm font-semibold text-zinc-100">
                          {name}
                        </div>
                        <div className="font-mono text-xs text-zinc-400">
                          {handle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-400" />
                  </a>
                ))}
              </div>
            </div>
          </HudFrame>
        </motion.div>
      </div>
    </StageSection>
  );
}
