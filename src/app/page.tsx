import CallToAction from "@/components/CTA";
import Features from "@/components/Features";
import FooterSection from "@/components/Footer";
import HeroSection from "@/components/hero-section";
import { LogoCloud } from "@/components/logo-cloud";
import Pricing from "@/components/Pricing";
import TestimonialsSection from "@/components/Testimonials";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <LogoCloud />
      <Features />
      <TestimonialsSection />
      <Pricing />
      <CallToAction />
      <FooterSection />
    </main>
  );
}
