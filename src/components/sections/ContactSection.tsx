"use client";

import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  MessageSquare,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import {
  buildGmailComposeUrl,
  buildWhatsappUrl,
  isValidExternalUrl,
  type PortfolioContent,
} from "@/data/portfolio";
import { sectionRevealVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { contactSchema } from "@/lib/validation";

interface ContactSectionProps {
  content: PortfolioContent;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection({ content }: ContactSectionProps) {
  const { profile, ui } = content;
  const sectionMeta = ui.sections.contact;
  const formText = sectionMeta.form;

  const hasLinkedin = isValidExternalUrl(profile.linkedin);
  const hasGithub = isValidExternalUrl(profile.github);
  const whatsappUrl = profile.whatsapp
    ? buildWhatsappUrl(profile.whatsapp, profile.whatsappText)
    : "";

  const [copiedEmail, setCopiedEmail] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setFeedbackMessage("");

    const parsed = contactSchema.safeParse({
      name,
      email,
      subject,
      message,
      website,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setFeedbackMessage("Periksa kembali kolom yang ditandai di bawah.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setStatus("error");
        setFeedbackMessage(data.message || formText.errorFallback);
        return;
      }

      setStatus("success");
      setFeedbackMessage(data.message || formText.successMessage);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedbackMessage(formText.errorFallback);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-border bg-surface/20 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Direct Closing Block */}
        <motion.div
          variants={sectionRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="border-b border-border/80 pb-10 sm:pb-12"
        >
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            {sectionMeta.code}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-fluid-h2 font-display font-bold text-foreground"
          >
            {sectionMeta.title}
          </h2>
          <p className="mt-2.5 max-w-2xl text-fluid-body text-muted">
            {sectionMeta.subtitle}
          </p>

          {/* Alamat Email Utama + Aksi Cepat */}
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <a
              href={buildGmailComposeUrl(profile.email)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 font-display text-xl font-bold tracking-tight text-foreground transition-colors hover:text-accent sm:text-2xl lg:text-3xl"
            >
              <span className="break-all">{profile.email}</span>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </a>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-border bg-surface px-4 text-xs font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
              >
                {copiedEmail ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-accent">Email Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="h-3.5 w-3.5 text-muted"
                      aria-hidden="true"
                    />
                    <span>Salin Email</span>
                  </>
                )}
              </button>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-accent/35 bg-accent-soft px-4 text-xs font-semibold text-accent transition-colors hover:border-accent"
                >
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ui.contactWhatsappOption}</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Bottom Split: Tautan & Lokasi (Kiri) + Form Ringkas (Kanan) */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Kolom Kiri: Metadata & Tautan */}
          <motion.div
            variants={sectionRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-6 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                {sectionMeta.locationLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {profile.location}
              </p>
            </div>

            <div className="border-t border-border/75 pt-5">
              <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                Profil &amp; CV
              </p>
              <div className="mt-3 flex flex-col items-start gap-2.5">
                {hasLinkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 text-sm font-medium text-foreground/85 transition-colors hover:text-accent"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>{sectionMeta.linkedinLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span className="inline-flex min-h-[38px] items-center gap-2 font-mono text-xs text-muted/70">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn (belum diisi)</span>
                  </span>
                )}

                {hasGithub ? (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 text-sm font-medium text-foreground/85 transition-colors hover:text-accent"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>{sectionMeta.githubLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span className="inline-flex min-h-[38px] items-center gap-2 font-mono text-xs text-muted/70">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub (belum diisi)</span>
                  </span>
                )}

                <a
                  href={profile.cvUrl}
                  download
                  className="mt-1 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-border bg-surface px-4 text-xs font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Download className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{ui.downloadCv} (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Kolom Kanan: Form Pesan */}
          <motion.div
            variants={sectionRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Honeypot anti-spam */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.12em] text-muted uppercase"
                  >
                    {formText.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={formText.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? "error-name" : undefined
                    }
                    className="mt-1 min-h-[44px] w-full border-0 border-b border-border bg-transparent px-0 py-2 text-sm text-foreground placeholder:text-muted/55 transition-colors focus:border-accent focus:outline-none sm:text-[15px]"
                  />
                  {fieldErrors.name && (
                    <p
                      id="error-name"
                      className="mt-1.5 font-mono text-xs text-red-500"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-[0.12em] text-muted uppercase"
                  >
                    {formText.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={formText.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? "error-email" : undefined
                    }
                    className="mt-1 min-h-[44px] w-full border-0 border-b border-border bg-transparent px-0 py-2 text-sm text-foreground placeholder:text-muted/55 transition-colors focus:border-accent focus:outline-none sm:text-[15px]"
                  />
                  {fieldErrors.email && (
                    <p
                      id="error-email"
                      className="mt-1.5 font-mono text-xs text-red-500"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] tracking-[0.12em] text-muted uppercase"
                >
                  {formText.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder={formText.subjectPlaceholder}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={
                    fieldErrors.subject ? "error-subject" : undefined
                  }
                  className="mt-1 min-h-[44px] w-full border-0 border-b border-border bg-transparent px-0 py-2 text-sm text-foreground placeholder:text-muted/55 transition-colors focus:border-accent focus:outline-none sm:text-[15px]"
                />
                {fieldErrors.subject && (
                  <p
                    id="error-subject"
                    className="mt-1.5 font-mono text-xs text-red-500"
                  >
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-[0.12em] text-muted uppercase"
                >
                  {formText.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder={formText.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? "error-message" : undefined
                  }
                  className="mt-1 w-full resize-y border-0 border-b border-border bg-transparent px-0 py-2 text-sm leading-relaxed text-foreground placeholder:text-muted/55 transition-colors focus:border-accent focus:outline-none sm:text-[15px]"
                />
                {fieldErrors.message && (
                  <p
                    id="error-message"
                    className="mt-1.5 font-mono text-xs text-red-500"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {feedbackMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-accent/40 bg-accent-soft text-foreground"
                      : "border-red-500/40 bg-red-500/10 text-foreground"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                      aria-hidden="true"
                    />
                  )}
                  <span>{feedbackMessage}</span>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-accent-foreground transition-transform duration-200 hover:opacity-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>{formText.submitting}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{formText.submit}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}