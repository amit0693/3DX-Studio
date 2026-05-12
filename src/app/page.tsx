import { HeroSection } from "@/components/marketing/hero-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { HowItWorksSection } from "@/components/marketing/how-it-works";
import { MaterialsPreview } from "@/components/marketing/materials-preview";
import { TestimonialsSection } from "@/components/marketing/testimonials";
import { CTASection } from "@/components/marketing/cta-section";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <HowItWorksSection />
        <MaterialsPreview />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
