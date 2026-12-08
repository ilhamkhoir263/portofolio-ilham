import { ArrowUp, Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import {
  buildGmailComposeUrl,
  isValidExternalUrl,
  type PortfolioContent,
} from "@/data/portfolio";

interface FooterProps {
  content: PortfolioContent;
}

export function Footer({ content }: FooterProps) {
  const { profile, ui } = content;
  const hasLinkedin = isValidExternalUrl(profile.linkedin);
  const hasGithub = isValidExternalUrl(profile.github);

  return (
    <footer className="border-t border-border/80 bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="font-display text-base font-bold text-foreground">
              {profile.name}
            </span>
            <span
              aria-hidden="true"
              className="font-mono text-xs text-muted/60"
            >
              ·
            </span>
            <span className="font-mono text-xs text-muted">
              {profile.location}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-muted sm:text-sm">
            {ui.footer.builtWith}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-start sm:gap-5">
          <div className="flex items-center gap-1">
            <a
              href={buildGmailComposeUrl(profile.email)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Email ${profile.name}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            {hasLinkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {hasGithub && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          <a
            href="#hero"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border/80 bg-surface/60 px-3.5 font-mono text-xs text-foreground/90 transition-colors hover:border-accent/60 hover:text-accent"
          >
            <span>{ui.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}