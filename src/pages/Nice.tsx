import { MessageCircle } from "lucide-react";
import { ProductLayout, ProductHero } from "@/components/salamandra/ProductLayout";
import PhotoGallery from "@/components/salamandra/PhotoGallery";
import { Button } from "@/components/ui/button";
import { galleryFor } from "@/lib/galleries";
import { niceAppointmentLink } from "@/lib/product-catalog";
import { realPhotos } from "@/lib/real-photos";
import lingerie from "@/assets/nice-lingerie.jpg";
import { cn } from "@/lib/utils";

const lines = [
  { id: "lenceria", title: "Lencería", text: "Diseños exclusivos de lencería.", image: { src: lingerie, alt: "Lencería: propuesta conceptual de diseño", fit: "object-cover" } },
  { id: "drags", title: "DRAGs", text: "Diseños exclusivos para la expresión escénica.", image: { src: realPhotos.drag.src, alt: realPhotos.drag.alt, fit: "object-contain bg-muted" } },
  { id: "alta-costura", title: "Alta Costura", text: "Vestidos de gala y diseños a medida para tus ocasiones más importantes. Cada pieza nace de una cita con Nicole: tus medidas, tu estilo y el momento que quieres vivir.", gallery: true },
] as const;

const Nice = () => {
  const couture = galleryFor("altacostura");
  return <ProductLayout><ProductHero title="NiCe" subtitle="Diseños exclusivos de Nicole Cevallos" image={realPhotos.drag.src} alt={realPhotos.drag.alt} />
    <section className="px-6 md:px-12 pt-16 md:pt-24"><div className="max-w-7xl mx-auto grid sm:grid-cols-3 gap-4">{lines.map((line, i) => <a key={line.id} href={`#${line.id}`} className="group rounded-lg border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"><p className="text-xs text-rose-dark mb-4">0{i + 1}</p><h2 className="font-heading text-3xl italic tracking-normal mb-2">{line.title}</h2><p className="text-sm text-taupe">{line.id === "alta-costura" ? "Vestidos de gala y diseños a medida." : line.text}</p></a>)}</div></section>
    <section className="section-padding"><div className="max-w-7xl mx-auto space-y-16 md:space-y-24">{lines.map((line, index) => {
      const image = "image" in line ? line.image : couture[0];
      const fit = "image" in line ? line.image.fit : "object-contain bg-overlay";
      return <section key={line.id} id={line.id} aria-labelledby={`${line.id}-title`} className="scroll-mt-24">
        <div className={cn("grid gap-8 md:gap-12 items-center", image && "md:grid-cols-2")}>
          {image && <img src={image.src} alt={image.alt} width={1536} height={1024} loading="lazy" className={cn("w-full aspect-[4/3] rounded-lg", fit, index % 2 === 1 && "md:order-2")} />}
          <div className={cn(!image && "rounded-lg border border-border bg-background p-8 sm:p-12 max-w-3xl")}><p className="text-xs text-taupe mb-4">NICOLE CEVALLOS · DISEÑO EXCLUSIVO</p><h2 id={`${line.id}-title`} className="font-heading text-4xl sm:text-5xl italic tracking-normal mb-6">{line.title}</h2><p className="text-taupe leading-relaxed">{line.text}</p>{"gallery" in line && <Button variant="hero" size="xl" className="mt-8 px-6 tracking-normal whitespace-normal h-auto min-h-14 py-4" asChild><a href={niceAppointmentLink()} target="_blank" rel="noopener noreferrer"><MessageCircle />Agenda tu cita por WhatsApp</a></Button>}</div>
        </div>
        {"gallery" in line && couture.length > 1 && <PhotoGallery photos={couture} label="Galería de Alta Costura" className="mt-8 sm:grid-cols-3 lg:grid-cols-4" />}
      </section>;
    })}</div></section></ProductLayout>;
};
export default Nice;
