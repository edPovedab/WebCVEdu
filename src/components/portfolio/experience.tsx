"use client";

import { motion } from "framer-motion";
import { MapPin, Briefcase, ChevronRight, Zap } from "lucide-react";
import { experiences, type Experience } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

function TimelineItem({ exp, index }: { exp: Experience; index: number }) {
  const isLast = index === experiences.length - 1;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="relative pl-10 sm:pl-14"
    >
      {/* Node + line */}
      <div className="absolute left-0 top-1.5 flex flex-col items-center">
        <span
          className={cn(
            "relative flex size-7 items-center justify-center rounded-full border-2 bg-background",
            exp.current
              ? "border-primary text-primary"
              : "border-border text-muted-foreground"
          )}
        >
          {exp.current && (
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/40" />
          )}
          <Briefcase className="size-3.5" />
        </span>
        {!isLast && (
          <span className="mt-1 w-px flex-1 bg-gradient-to-b from-border to-transparent" style={{ minHeight: "calc(100% - 2rem)" }} />
        )}
      </div>

      {/* Card */}
      <div
        className={cn(
          "group rounded-2xl border bg-card/50 p-5 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-black/5 sm:p-6",
          exp.current
            ? "border-primary/30 hover:border-primary/50"
            : "border-border/60 hover:border-border"
        )}
      >
        {/* Header */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                {exp.company}
              </h3>
              {exp.current && (
                <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                  <span className="size-1 rounded-full bg-primary" />
                  Current
                </span>
              )}
            </div>
            <p className="mt-0.5 text-sm font-medium text-primary">
              {exp.role}
            </p>
          </div>
          <div className="text-left text-xs text-muted-foreground sm:text-right">
            <div className="font-mono font-medium">{exp.period}</div>
            <div className="mt-0.5 inline-flex items-center gap-1">
              <MapPin className="size-3" />
              {exp.location}
            </div>
          </div>
        </div>

        <p className="mt-3 text-sm text-muted-foreground">{exp.summary}</p>

        {/* Highlights */}
        <ul className="mt-4 space-y-2.5">
          {exp.highlights.map((h, i) => (
            <li
              key={i}
              className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
            >
              <ChevronRight className="mt-0.5 size-4 shrink-0 text-primary/70" />
              <span>
                {h.text}
                {h.metric && (
                  <span className="ml-1.5 inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-1.5 py-0.5 align-middle font-mono text-[11px] font-semibold text-primary">
                    <Zap className="size-2.5" />
                    {h.metric}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've built and shipped"
          description="Five years across two global organizations — automating SAP workflows, owning vendor master data, and supporting AP operations across NORAM and EMEA."
        />

        <div className="mt-12 space-y-8">
          {experiences.map((exp, i) => (
            <TimelineItem key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
