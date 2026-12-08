"use client";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import {
  LocaleProvider,
  useLocale,
} from "@/components/providers/LocaleProvider";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { getPortfolioData } from "@/data/portfolio";

function HomePageContent() {
  const { locale } = useLocale();
  const content = getPortfolioData(locale);

  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar content={content} />

      <main id="main-content" className="flex-1">
        <HeroSection content={content} />
        <AboutSection content={content} />
        <TechStackSection content={content} />
        <ProjectsSection content={content} />
        <ExperienceSection content={content} />
        <EducationSection content={content} />
        <ContactSection content={content} />
      </main>

      <Footer content={content} />
    </div>
  );
}

export default function HomePage() {
  return (
    <LocaleProvider>
      <HomePageContent />
    </LocaleProvider>
  );
}