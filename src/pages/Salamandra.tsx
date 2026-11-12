import BrandHeader from "@/components/salamandra/BrandHeader";
import BrandHero from "@/components/salamandra/BrandHero";
import BrandLines from "@/components/salamandra/BrandLines";
import BrandPillars from "@/components/salamandra/BrandPillars";
import BrandTestimonials from "@/components/salamandra/BrandTestimonials";
import BrandCTA from "@/components/salamandra/BrandCTA";
import BrandFooter from "@/components/salamandra/BrandFooter";

const Salamandra = () => (
  <div className="bg-cream text-charcoal min-h-screen"><BrandHeader /><main><BrandHero /><BrandLines /><BrandPillars /><BrandTestimonials /><BrandCTA /></main><BrandFooter /></div>
);

export default Salamandra;