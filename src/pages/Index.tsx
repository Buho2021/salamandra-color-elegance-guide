import MembershipLayout from "@/components/salamandra/MembershipLayout";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import MonthlyShowcaseSection from "@/components/MonthlyShowcaseSection";
import ZodiacSection from "@/components/ZodiacSection";
import WhySection from "@/components/WhySection";
import BenefitsSection from "@/components/BenefitsSection";
import ProductSection from "@/components/ProductSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";

const Index = () => {
  return (
    <MembershipLayout>
      <main>
        <HeroSection />
        <HowItWorksSection />
        <MonthlyShowcaseSection />
        <ZodiacSection />
        <WhySection />
        <BenefitsSection />
        <ProductSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
      </main>
    </MembershipLayout>
  );
};

export default Index;
