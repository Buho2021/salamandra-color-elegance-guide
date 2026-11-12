import { MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brandContact } from "@/lib/salamandra";
const BrandCTA = () => (
  <section className="bg-primary section-padding" aria-labelledby="cta-title"><div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8"><div><p className="text-xs text-charcoal/70 mb-4">TU IDEA, NUESTRO PRÓXIMO PROYECTO</p><h2 id="cta-title" className="font-heading text-4xl sm:text-5xl italic tracking-normal text-charcoal">Hagamos algo con propósito.</h2></div><Button variant="hero" size="xl" className="tracking-normal px-6 shrink-0" asChild><a href={brandContact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle />Hablemos por WhatsApp<ArrowUpRight /></a></Button></div></section>
);
export default BrandCTA;