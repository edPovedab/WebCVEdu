"use client";

import { motion } from "framer-motion";
import {
  TrendingDown,
  Clock,
  ShieldCheck,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { achievements } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";

const iconMap: Record<string, LucideIcon> = {
  TrendingDown,
  Clock,
  ShieldCheck,
  GraduationCap,
};

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative scroll-mt-24 border-y border-border/40 bg-muted/20 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Key Achievements"
          title="Results, not just responsibilities"
          description="The work I'm most proud of — measured in invoices cleared, hours saved, and tools that didn't exist before I built them."
          align="center"
        />

        <div className="mt-12 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => {
            const Icon = iconMap[a.icon] ?? ShieldCheck;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/5"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-primary/10 blur-3xl transition-all group-hover:bg-primary/20" />

                <div className="relative">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>

                  <div className="mt-5 text-4xl font-bold tracking-tight text-gradient-primary sm:text-5xl">
                    {a.metric}
                  </div>

                  <h3 className="mt-2 text-base font-semibold leading-tight">
                    {a.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {a.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
