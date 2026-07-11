"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  MapPin,
  Mail,
  Linkedin,
  Sparkles,
  Code2,
  TrendingDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, stats } from "@/lib/portfolio-data";
import { assetPath } from "@/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

function RotatingRole() {
  const roles = profile.roles;
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % roles.length),
      2800
    );
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <span className="relative inline-flex h-[1.2em] overflow-hidden align-bottom">
      {roles.map((role, i) => (
        <motion.span
          key={role}
          className="text-gradient-primary absolute left-0 top-0 whitespace-nowrap font-semibold"
          initial={{ y: "100%", opacity: 0 }}
          animate={{
            y: i === index ? "0%" : i === (index + roles.length - 1) % roles.length ? "-100%" : "100%",
            opacity: i === index ? 1 : 0,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {role}
        </motion.span>
      ))}
      {/* spacer to reserve width of longest role */}
      <span className="invisible whitespace-nowrap font-semibold">
        {roles.reduce((a, b) => (a.length >= b.length ? a : b), "")}
      </span>
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-36 md:pt-40 md:pb-28"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute right-0 top-1/3 size-[28rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-0 left-0 size-[24rem] rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start"
        >
          {/* Availability badge */}
          <motion.div
            variants={item}
            className="group inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary backdrop-blur-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {profile.availability}
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            {profile.firstName}{" "}
            <span className="text-gradient-primary">{profile.lastName}</span>
          </motion.h1>

          {/* Rotating role */}
          <motion.div
            variants={item}
            className="mt-4 text-xl font-medium text-muted-foreground sm:text-2xl md:text-3xl"
          >
            <RotatingRole />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          {/* Quick tech line */}
          <motion.div
            variants={item}
            className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground"
          >
            <span className="rounded-md bg-card/60 px-2 py-1 ring-1 ring-border/60">SAP FI</span>
            <span className="text-primary">·</span>
            <span className="rounded-md bg-card/60 px-2 py-1 ring-1 ring-border/60">Python</span>
            <span className="text-primary">·</span>
            <span className="rounded-md bg-card/60 px-2 py-1 ring-1 ring-border/60">Pandas</span>
            <span className="text-primary">·</span>
            <span className="rounded-md bg-card/60 px-2 py-1 ring-1 ring-border/60">SQL</span>
            <span className="text-primary">·</span>
            <span className="rounded-md bg-card/60 px-2 py-1 ring-1 ring-border/60">Power Query</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg" className="group rounded-full shadow-lg shadow-primary/20">
              <a href="#contact" className="gap-2">
                Let&apos;s work together
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group rounded-full border-border/60 bg-card/40 backdrop-blur-sm"
            >
              <a href={assetPath("/Eduardo_Poveda_CV.pdf")} download className="gap-2">
                <Download className="size-4" />
                Download CV
              </a>
            </Button>
          </motion.div>

          {/* Contact chips */}
          <motion.div
            variants={item}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-primary" />
              {profile.location}
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Mail className="size-3.5 text-primary" />
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Linkedin className="size-3.5 text-primary" />
              LinkedIn
            </a>
          </motion.div>
        </motion.div>

        {/* Stat cards */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={container}
          className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {stats.map((stat, i) => {
            const Icon =
              i === 0 ? Sparkles : i === 1 ? TrendingDown : i === 2 ? Code2 : Sparkles;
            return (
              <motion.div
                key={stat.label}
                variants={item}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-4 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-card/80 sm:p-5"
              >
                <div className="absolute -right-6 -top-6 size-20 rounded-full bg-primary/5 blur-2xl transition-all group-hover:bg-primary/15" />
                <div className="relative">
                  <Icon className="mb-3 size-4 text-primary" />
                  <div className="text-3xl font-bold tracking-tight text-gradient-primary sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm font-medium leading-tight">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-muted-foreground">
                    {stat.description}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
