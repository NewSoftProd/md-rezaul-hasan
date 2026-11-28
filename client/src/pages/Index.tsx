import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { ExperienceTimeline } from "@/components/portfolio/ExperienceTimeline";
import { ProjectsShowcase } from "@/components/portfolio/ProjectsShowcase";
import { Blogs } from "@/components/portfolio/Blogs";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { LearningTopics } from "@/components/portfolio/LearningTopics";
import { Footer } from "@/components/portfolio/Footer";
import {EducationTimeline} from "@/components/portfolio/EducationTimeline";
import { QrCodeCard } from "@/components/portfolio/QrCodeCard";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#qr-code") {
      const frame = window.requestAnimationFrame(() => {
        const destination = window.matchMedia(
          "(min-width: 1280px) and (hover: hover) and (pointer: fine)"
        ).matches
          ? "desktop"
          : "mobile";
        document
          .querySelector<HTMLElement>(`[data-qr-destination="${destination}"]`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      });

      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo(0, 0);
  }, [location.hash]);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="portfolio-layout min-w-0">
        <div className="portfolio-sections min-w-0">
          <Hero />
          <section
            id="qr-code"
            data-qr-destination="mobile"
            className="qr-mobile-card border-y border-border bg-secondary/30 py-8"
          >
            <div className="container mx-auto px-4">
              <QrCodeCard />
            </div>
          </section>
          <ExperienceTimeline />
          <ProjectsShowcase />
          <Blogs />
          <SkillsSection />
          <LearningTopics />
          <EducationTimeline />
        </div>
        <aside
          data-qr-destination="desktop"
          className="qr-desktop-card"
          aria-label="Scan to visit this portfolio"
        >
          <div className="sticky top-24">
            <QrCodeCard />
          </div>
        </aside>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
