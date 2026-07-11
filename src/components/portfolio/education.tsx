"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, CheckCircle2, BookOpen } from "lucide-react";
import { education } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education"
          title="Always learning, on both sides of the table"
          description="A Business Administration foundation, now paired with a Systems Engineering degree — the exact combination behind my finance-to-automation transition."
        />

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2">
          {education.map((edu, i) => {
            const inProgress = edu.status === "In Progress";
            return (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-2xl border bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 sm:p-7",
                  inProgress
                    ? "border-primary/30 hover:border-primary/50"
                    : "border-border/60 hover:border-border"
                )}
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-primary/10 blur-3xl transition-all group-hover:bg-primary/20" />

                <div className="relative flex items-start justify-between gap-3">
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-xl border",
                      inProgress
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-border/60 bg-muted/40 text-foreground"
                    )}
                  >
                    {inProgress ? (
                      <BookOpen className="size-5" />
                    ) : (
                      <GraduationCap className="size-5" />
                    )}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                      inProgress
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-emerald-500/30 bg-emerald-500/10 text-emerald-500 dark:text-emerald-400"
                    )}
                  >
                    {inProgress ? (
                      <>
                        <span className="size-1 animate-pulse rounded-full bg-primary" />
                        {edu.status}
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="size-2.5" />
                        {edu.status}
                      </>
                    )}
                  </span>
                </div>

                <h3 className="relative mt-5 text-lg font-semibold tracking-tight sm:text-xl">
                  {edu.institution}
                </h3>
                <p className="relative mt-1 text-sm font-medium text-primary">
                  {edu.degree}
                </p>

                <div className="relative mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-mono font-medium">
                    {edu.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3" />
                    {edu.location}
                  </span>
                </div>

                {inProgress && typeof edu.progress === "number" && (
                  <div className="relative mt-5">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Completion</span>
                      <span className="font-mono font-semibold text-primary">
                        {edu.progress}%
                      </span>
                    </div>
                    <Progress value={edu.progress} className="h-2" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
