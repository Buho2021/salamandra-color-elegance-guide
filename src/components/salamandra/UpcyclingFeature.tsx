import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle, Scissors, Shirt, Sparkles, Stamp } from "lucide-react";
import { Button } from "@/components/ui/button";
import PhotoGallery from "./PhotoGallery";
import { galleryFor } from "@/lib/galleries";
import { upcyclingQuoteLink, upcyclingServices } from "@/lib/product-catalog";
import { cn } from "@/lib/utils";

const icons = { parches: Sparkles, serigrafia: Stamp, retazos: Scissors, rediseno: Shirt } as const;
const accents = [
  { text: "text-upcycling-fuchsia", border: "border-upcycling-fuchsia", bg: "bg-upcycling-fuchsia" },
  { text: "text-upcycling-neon", border: "border-upcycling-neon", bg: "bg-upcycling-neon" },
  { text: "text-upcycling-turquoise", border: "border-upcycling-turquoise", bg: "bg-upcycling-turquoise" },
  { text: "text-upcycling-fuchsia", border: "border-upcycling-fuchsia", bg: "bg-upcycling-fuchsia" },
];

/** Sección Upcycling: única zona del sitio con acentos vivos. */
const UpcyclingFeature = ({ showClothesLink = false }: { showClothesLink?: boolean }) => {
  const [service, setService] = useState<string>(upcyclingServices[0].id);
  const allPhotos = galleryFor("upcycling");
  // En el bloque destacado de Moda consciente se muestra una selección; la galería completa vive en Salamandra Clothes.
  const photos = showClothesLink ? allPhotos.slice(0, 6) : allPhotos;
  return <section id="upcycling" aria-labelledby="upcycling-title" className="relative overflow-hidden bg-overlay text-cream scroll-mt-20">
    <div aria-hidden="true" className="flex h-2"><span className="flex-1 bg-upcycling-fuchsia" /><span className="flex-1 bg-upcycling-neon" /><span className="flex-1 bg-upcycling-turquoise" /></div>
    <div className="section-padding"><div className="max-w-7xl mx-auto">
      <div>
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-widest text-upcycling-neon mb-6">Upcycling · Hecho a mano en Ecuador</p>
          <h2 id="upcycling-title" className="font-heading text-5xl sm:text-6xl lg:text-7xl italic tracking-normal leading-none">Alarga la vida de <span className="text-upcycling-fuchsia">cada</span> <span className="text-upcycling-turquoise">prenda</span></h2>
          <p className="text-cream/80 text-lg leading-relaxed mt-8 max-w-lg">En nuestro taller cortamos, estampamos, bordamos y reconstruimos a mano. Cada pieza recupera su valor con una historia nueva.</p>
          {showClothesLink && <Button variant="link" className="px-0 mt-6 text-cream" asChild><Link to="/moda-consciente/salamandra-clothes">Conoce Salamandra Clothes<ArrowUpRight /></Link></Button>}
        </div>
        <PhotoGallery photos={photos} label="Fotos del taller de upcycling" variant="mosaic" className={showClothesLink ? "mt-12 lg:columns-3" : "mt-12 lg:columns-4"} />
      </div>
      <div className="mt-20">
        <h3 className="font-heading text-4xl sm:text-5xl italic tracking-normal mb-3">Dale otra vida a tu prenda</h3>
        <p className="text-cream/70 mb-10">Elige una alternativa y cotiza por WhatsApp.</p>
        <div role="group" aria-label="Alternativas de upcycling" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {upcyclingServices.map((item, index) => {
            const Icon = icons[item.id]; const accent = accents[index]; const active = service === item.id;
            return <button key={item.id} type="button" aria-pressed={active} onClick={() => setService(item.id)} className={cn("rounded-lg border-2 p-6 text-left transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream", active ? cn(accent.border, "bg-cream/10") : "border-cream/15 bg-cream/5")}>
              <span className={cn("mb-6 flex h-12 w-12 items-center justify-center rounded-full text-overlay", accent.bg)}><Icon className="h-6 w-6" /></span>
              <span className={cn("block font-heading text-2xl tracking-normal mb-3", active && accent.text)}>{item.name}</span>
              <span className="block text-sm text-cream/70 leading-relaxed">{item.text}</span>
            </button>;
          })}
        </div>
        <Button variant="upcycling" size="xl" className="mt-10 px-6 whitespace-normal h-auto min-h-14 py-4" asChild><a href={upcyclingQuoteLink(service)} target="_blank" rel="noopener noreferrer"><MessageCircle />Cotizar por WhatsApp</a></Button>
      </div>
    </div></div>
  </section>;
};
export default UpcyclingFeature;
