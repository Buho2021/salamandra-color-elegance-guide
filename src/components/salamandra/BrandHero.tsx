import { Link } from "react-router-dom";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import editorial from "@/assets/salamandra-editorial.jpg";
import { corporateBags } from "@/lib/salamandra";

const BrandHero = () => (
  <section className="salamandra-hero relative flex items-center bg-cream overflow-hidden" aria-labelledby="brand-hero-title">
    <img src={editorial} alt="Moda sostenible ecuatoriana: prendas naturales y bolso de yute" width={1536} height={1024} fetchPriority="high" className="salamandra-hero-photo absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-cream/70 md:bg-cream/10" />
    <div className="relative max-w-7xl w-full mx-auto px-6 md:px-12 pt-28 pb-20">
      <div className="max-w-xl">
        <p className="inline-flex items-center gap-2 text-xs font-medium text-charcoal mb-6"><span className="w-2 h-2 rounded-full bg-rose-dark" />Hecho en Ecuador</p>
        <p className="font-heading text-3xl italic text-charcoal mb-4 tracking-normal">Salamandra</p>
        <h1 id="brand-hero-title" className="font-heading text-4xl sm:text-5xl lg:text-6xl font-medium leading-none tracking-normal text-charcoal text-balance">Moda consciente <em className="font-normal">que respeta nuestro planeta</em></h1>
        <p className="mt-6 text-base sm:text-lg text-charcoal/80 leading-relaxed max-w-lg">Bolsos ecológicos, ropa con propósito, asesoría de color y eventos de moda, con diseño ecuatoriano</p>
        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <Button variant="hero" size="xl" className="tracking-normal px-6" asChild><Link to={corporateBags.path}>Cotiza tus bolsos <ArrowRight /></Link></Button>
          <Button variant="heroOutline" size="xl" className="tracking-normal px-6" asChild><Link to="/colores-que-comunican">Descubre tus colores <ArrowRight /></Link></Button>
        </div>
      </div>
    </div>
    <a href="#universo-salamandra" aria-label="Explorar Salamandra" className="absolute bottom-5 left-6 md:left-12 text-charcoal"><ArrowDown className="w-5 h-5 motion-safe:animate-bounce" /></a>
  </section>
);
export default BrandHero;