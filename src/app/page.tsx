import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import AboutAuthorSection from "@/components/AboutAuthorSection";
import ExperienceSection from "@/components/ExperienceSection";
import WhyHireMeSection from "@/components/WhyHireMeSection";
import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactCtaSection from "@/components/ContactCtaSection";
import MarqueeBanner from "@/components/MarqueeBanner";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <AboutAuthorSection />
        <ExperienceSection />
        <WhyHireMeSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ContactCtaSection />
        <MarqueeBanner />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}
