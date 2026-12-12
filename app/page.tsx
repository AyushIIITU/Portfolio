"use client";

import { Suspense } from "react";
import { MotionConfig } from "framer-motion";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { Navbar } from "@/components/navbar";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { ThemeProvider } from "@/components/theme-provider";
import { Chatbot } from "@/components/chatbot";
import ChatbotWrapper from "@/components/ChatbotWrapper";

export default function Home() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen w-full flex-col">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <ProjectsSection />
            <ExperienceSection />
            <AboutSection />
            <SkillsSection />
            <ContactSection />
          </main>
          <Footer />
          <Suspense fallback={null}>
            <ChatbotWrapper>
              {(chatOpen: boolean) => <Chatbot open={chatOpen} />}
            </ChatbotWrapper>
          </Suspense>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
