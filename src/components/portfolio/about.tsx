"use client";

import { motion } from "framer-motion";
import { Quote, ArrowDownRight } from "lucide-react";
import { aboutParagraphs, quickFacts } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="From finance operations to automation engineering"
          description="The domain expertise of an AP analyst, the mindset of an engineer — and a track record of building tools that prove it."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            {aboutParagraphs.map((para, i) => (
              <p
                key={i}
                className="text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base"
              >
                {para}
              </p>
            ))}

            {/* Pull quote */}
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="relative mt-6 overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6"
            >
              <Quote className="absolute -top-2 -left-1 size-12 text-primary/20" />
              <blockquote className="relative text-base font-medium leading-relaxed sm:text-lg">
                &ldquo;The best way to fix a repetitive process is to automate it
                — and the best automation comes from someone who actually
                understands the process.&rdquo;
              </blockquote>
              <figcaption className="relative mt-3 text-sm text-muted-foreground">
                — Eduardo, on his approach to AP automation
              </figcaption>
            </motion.figure>
          </motion.div>

          {/* Quick facts card */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative h-fit overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-1 backdrop-blur-sm lg:sticky lg:top-24"
          >
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/10 to-transparent" />
            <div className="relative rounded-xl p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                <ArrowDownRight className="size-4 text-primary" />
                Quick Facts
              </div>
              <dl className="mt-5 divide-y divide-border/60">
                {quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <dt className="text-sm text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="text-right text-sm font-medium">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
