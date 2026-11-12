import { Link } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import BrandHeader from "@/components/salamandra/BrandHeader";
import BrandFooter from "@/components/salamandra/BrandFooter";
import { Button } from "@/components/ui/button";
import { brandContact } from "@/lib/salamandra";
const BrandUpcoming = ({ title }: { title: string }) => (
  <div className="bg-cream min-h-screen"><BrandHeader /><main className="section-padding pt-32 min-h-screen flex items-center justify-center text-center"><div><p className="text-sm text-taupe mb-6">{title}</p><h1 className="font-heading text-5xl sm:text-6xl italic tracking-normal text-charcoal mb-10">Próximamente</h1><div className="flex flex-col sm:flex-row justify-center gap-4"><Button variant="hero" size="xl" className="tracking-normal px-6" asChild><a href={brandContact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle />Escríbenos por WhatsApp</a></Button><Button variant="link" asChild><Link to="/"><ArrowLeft />Volver a Salamandra</Link></Button></div></div></main><BrandFooter /></div>
);
export default BrandUpcoming;