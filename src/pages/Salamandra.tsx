import BrandHeader from "@/components/salamandra/BrandHeader";
import MembershipHero from "@/components/salamandra/MembershipHero";
import MembershipBenefits from "@/components/salamandra/MembershipBenefits";
import BrandLines from "@/components/salamandra/BrandLines";
import BrandPillars from "@/components/salamandra/BrandPillars";
import BrandCTA from "@/components/salamandra/BrandCTA";
import BrandFooter from "@/components/salamandra/BrandFooter";

/** Home: the membership leads (hero + monthly benefits); the brand lines follow. */
const Salamandra = () => (
  <div className="bg-cream text-charcoal min-h-screen"><BrandHeader /><main><MembershipHero /><MembershipBenefits /><BrandLines /><BrandPillars /><BrandCTA /></main><BrandFooter /></div>
);

export default Salamandra;
