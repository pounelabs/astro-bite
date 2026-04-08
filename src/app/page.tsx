import Header from "@/components/sections/Header";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import DailyDoseSection from "@/components/sections/DailyDoseSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import FooterCTA from "@/components/sections/FooterCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <DailyDoseSection />
        <TestimonialSection />
        <FooterCTA />
      </main>
    </>
  );
}
