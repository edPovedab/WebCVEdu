"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Code2,
  BarChart3,
  ReceiptText,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skillCategories, type SkillCategory } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Code2,
  BarChart3,
  ReceiptText,
  Workflow,
  Wrench,
};

const levelStyles: Record<
  NonNullable<SkillCategory["skills"][number]["level"]>,
  { label: string; className: string; dot: string }
> = {
  core: {
    label: "Core",
    className:
      "border-primary/40 bg-primary/10 text-primary",
    dot: "bg-primary",
  },
  advanced: {
    label: "Advanced",
    className:
      "border-border/60 bg-muted/40 text-foreground",
    dot: "bg-foreground/60",
  },
  learning: {
    label: "Learning",
    className:
      "border-accent-foreground/30 bg-accent/30 text-accent-foreground",
    dot: "bg-accent-foreground",
  },
};

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const Icon = iconMap[category.icon] ?? Code2;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-card/50 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 sm:p-6",
        category.highlight
          ? "border-primary/30 hover:border-primary/50"
          : "border-border/60 hover:border-border"
      )}
    >
      {/* glow */}
      <div
        className={cn(
          "pointer-events-none absolute -right-10 -top-10 size-32 rounded-full blur-3xl transition-opacity duration-300",
          category.highlight ? "bg-primary/15 opacity-100" : "bg-primary/5 opacity-0 group-hover:opacity-100"
        )}
      />

      <div className="relative flex items-center gap-3">
        <span
          className={cn(
            "flex size-11 items-center justify-center rounded-xl border transition-colors",
            category.highlight
              ? "border-primary/30 bg-primary/10 text-primary"
              : "border-border/60 bg-muted/40 text-foreground"
          )}
        >
          <Icon className="size-5" />
        </span>
        <div>
          <h3 className="text-base font-semibold tracking-tight">
            {category.title}
          </h3>
          <p className="text-xs text-muted-foreground">
            {category.skills.length} skills
          </p>
        </div>
      </div>

      <div className="relative mt-5 flex flex-wrap gap-1.5">
        {category.skills.map((skill) => {
          const level = skill.level ?? "advanced";
          const style = levelStyles[level];
          return (
            <span
              key={skill.name}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium",
                style.className
              )}
            >
              <span className={cn("size-1.5 rounded-full", style.dot)} />
              {skill.name}
            </span>
          );
        })}
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 border-y border-border/40 bg-muted/20 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="A hybrid toolkit: finance domain + engineering"
          description="Five years of hands-on ERP operations paired with a growing automation stack — the combination that lets me ship tools that actually fit the workflow."
        />

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.title} category={cat} index={i} />
          ))}
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center gap-4 text-xs text-muted-foreground"
        >
          <span className="font-medium">Proficiency:</span>
          {(["core", "advanced", "learning"] as const).map((lvl) => (
            <span key={lvl} className="inline-flex items-center gap-1.5">
              <span className={cn("size-1.5 rounded-full", levelStyles[lvl].dot)} />
              {levelStyles[lvl].label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
