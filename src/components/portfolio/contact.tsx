"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MailOpen,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Please tell me your name (at least 2 characters).")
    .max(80, "That name is a bit long — please keep it under 80 characters."),
  email: z
    .string()
    .min(1, "An email is required so I can reply.")
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .min(3, "A short subject helps me prioritize (at least 3 characters).")
    .max(120, "Please keep the subject under 120 characters."),
  message: z
    .string()
    .min(10, "A few more words would help (at least 10 characters).")
    .max(2000, "Please keep the message under 2000 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

type ContactItem = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

const contactItems: ContactItem[] = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
];

export function Contact() {
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = (values: ContactFormValues) => {
    // GitHub Pages has no backend, so we hand the message off to the
    // visitor's email client via a prefilled mailto: link. The form
    // validation above guarantees the fields are well-formed.
    setStatus("submitting");

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      "",
      values.message,
      "",
      "— Sent from eduardo's portfolio website",
    ].join("\n");

    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      values.subject
    )}&body=${encodeURIComponent(body)}`;

    // Slight delay so the user sees the "Opening email..." state.
    setTimeout(() => {
      window.location.href = mailtoUrl;
      setStatus("success");
      toast.success("Opening your email client", {
        description:
          "If nothing happened, write me directly at edupove24@gmail.com.",
      });
      reset();
      setTimeout(() => setStatus("idle"), 5000);
    }, 600);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-border/40 bg-muted/20 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 size-[30rem] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 size-[26rem] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's build something efficient together"
          description="Recruiting for an automation, data, or AP role? Have a process that's crying out for a script? I'd love to hear about it."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <div className="rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-sm">
              <h3 className="text-base font-semibold">Contact details</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Based in Costa Rica · Open to remote & relocation
              </p>
              <ul className="mt-5 space-y-1">
                {contactItems.map((c) => {
                  const content = (
                    <div className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-muted/50">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                        <c.icon className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs uppercase tracking-wider text-muted-foreground">
                          {c.label}
                        </div>
                        <div className="truncate text-sm font-medium">
                          {c.value}
                        </div>
                      </div>
                    </div>
                  );
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a
                          href={c.href}
                          target={c.external ? "_blank" : undefined}
                          rel={c.external ? "noopener noreferrer" : undefined}
                          className="block"
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
              <p className="text-sm font-medium text-primary">
                Currently open to:
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                <li>· Data & Process Automation Engineering roles</li>
                <li>· AP / Finance Operations Analyst roles</li>
                <li>· SAP / Python automation projects (contract)</li>
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-sm sm:p-7"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="name"
                  className="text-sm font-medium"
                >
                  Name <span className="text-primary">*</span>
                </label>
                <Input
                  id="name"
                  placeholder="Jane Recruiter"
                  aria-invalid={!!errors.name}
                  {...register("name")}
                />
                {errors.name && (
                  <p className="flex items-center gap-1 text-xs text-destructive">
                    <AlertCircle className="size-3" />
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="text-sm font-medium"
                >
                  Email <span className="text-primary">*</span>
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jane@company.com"
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="flex items-center gap-1 text-xs text-destructive">
                    <AlertCircle className="size-3" />
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-1.5">
              <label htmlFor="subject" className="text-sm font-medium">
                Subject <span className="text-primary">*</span>
              </label>
              <Input
                id="subject"
                placeholder="Automation Engineer opportunity"
                aria-invalid={!!errors.subject}
                {...register("subject")}
              />
              {errors.subject && (
                <p className="flex items-center gap-1 text-xs text-destructive">
                  <AlertCircle className="size-3" />
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div className="mt-4 space-y-1.5">
              <label htmlFor="message" className="text-sm font-medium">
                Message <span className="text-primary">*</span>
              </label>
              <Textarea
                id="message"
                rows={5}
                placeholder="Hi Eduardo, we're hiring for..."
                aria-invalid={!!errors.message}
                {...register("message")}
              />
              {errors.message && (
                <p className="flex items-center gap-1 text-xs text-destructive">
                  <AlertCircle className="size-3" />
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Mailto notice */}
            <p className="mt-4 flex items-start gap-2 rounded-lg border border-border/60 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
              <MailOpen className="mt-0.5 size-3.5 shrink-0 text-primary" />
              <span>
                Submitting opens your email app with everything prefilled —
                just hit <strong className="font-semibold text-foreground">Send</strong>.
                Prefer it direct? Write to{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  {profile.email}
                </a>
                .
              </span>
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                size="lg"
                disabled={status === "submitting" || status === "success"}
                className="group gap-2 rounded-full shadow-lg shadow-primary/20"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Opening email...
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle2 className="size-4" />
                    Email opened
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground">
                I usually reply within 24 hours.
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
