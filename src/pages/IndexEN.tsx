import MembershipLayout from "@/components/salamandra/MembershipLayout";
import HeroSectionEN from "@/components/en/HeroSectionEN";
import WhySectionEN from "@/components/en/WhySectionEN";
import BenefitsSectionEN from "@/components/en/BenefitsSectionEN";
import ProductSectionEN from "@/components/en/ProductSectionEN";
import TestimonialsSectionEN from "@/components/en/TestimonialsSectionEN";
import PricingSectionEN from "@/components/en/PricingSectionEN";
import FAQSectionEN from "@/components/en/FAQSectionEN";

const IndexEN = () => {
  return (
    <MembershipLayout locale="en">
      <main>
        <HeroSectionEN />
        <WhySectionEN />
        <BenefitsSectionEN />
        <ProductSectionEN />
        <TestimonialsSectionEN />
        <PricingSectionEN />
        <FAQSectionEN />
      </main>
    </MembershipLayout>
  );
};

export default IndexEN;
