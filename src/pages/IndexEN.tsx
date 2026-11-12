import HeaderEN from "@/components/en/HeaderEN";
import HeroSectionEN from "@/components/en/HeroSectionEN";
import WhySectionEN from "@/components/en/WhySectionEN";
import BenefitsSectionEN from "@/components/en/BenefitsSectionEN";
import ProductSectionEN from "@/components/en/ProductSectionEN";
import TestimonialsSectionEN from "@/components/en/TestimonialsSectionEN";
import PricingSectionEN from "@/components/en/PricingSectionEN";
import FAQSectionEN from "@/components/en/FAQSectionEN";
import FooterEN from "@/components/en/FooterEN";

const IndexEN = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeaderEN />
      <main>
        <HeroSectionEN />
        <WhySectionEN />
        <BenefitsSectionEN />
        <ProductSectionEN />
        <TestimonialsSectionEN />
        <PricingSectionEN />
        <FAQSectionEN />
      </main>
      <FooterEN />
    </div>
  );
};

export default IndexEN;
