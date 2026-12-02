import { Footer } from "@/components/layout/Footer";
import { HudNavbar } from "@/components/layout/HudNavbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { DynamicAmbientLayer } from "@/components/ui/DynamicAmbientLayer";
import { WebCanvas } from "@/components/ui/WebCanvas";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#050507]">
      <WebCanvas />
      <DynamicAmbientLayer />
      <HudNavbar />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CredentialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
