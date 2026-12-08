import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Preloader } from "@/components/ui/Preloader";
import { getPortfolioData, isValidExternalUrl } from "@/data/portfolio";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ilhamkhoir.vercel.app";

const portfolio = getPortfolioData("id");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: portfolio.meta.siteTitle,
    template: `%s | ${portfolio.profile.name}`,
  },
  description: portfolio.meta.siteDescription,
  keywords: [
    "Ilham Khoir",
    "Full-Stack Developer",
    "IT Specialist",
    "Laravel",
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Jakarta",
  ],
  authors: [{ name: portfolio.profile.name, url: siteUrl }],
  creator: portfolio.profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: portfolio.meta.localeCode,
    url: siteUrl,
    siteName: portfolio.profile.name,
    title: portfolio.meta.siteTitle,
    description: portfolio.meta.siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.meta.siteTitle,
    description: portfolio.meta.siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

function buildPersonJsonLd() {
  const { profile, education, skills } = portfolio;
  const sameAs = [profile.linkedin, profile.github].filter((url) =>
    isValidExternalUrl(url)
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.about,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jakarta",
      addressCountry: "ID",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.institution,
    },
    knowsAbout: skills.flatMap((category) => category.items),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const personJsonLd = buildPersonJsonLd();

  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              <div
                aria-hidden="true"
                className="scene-fallback-bg pointer-events-none fixed inset-0 z-0 opacity-60"
              />
              <Preloader />
              <CustomCursor />
              <div className="relative z-10">{children}</div>
            </SmoothScrollProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}