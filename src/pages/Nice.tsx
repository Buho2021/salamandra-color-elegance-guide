import { MessageCircle } from "lucide-react";
import { ProductLayout, ProductHero } from "@/components/salamandra/ProductLayout";
import PhotoGallery from "@/components/salamandra/PhotoGallery";
import MembershipCTA from "@/components/salamandra/MembershipCTA";
import { Button } from "@/components/ui/button";
import { galleryFor, type GalleryPhoto } from "@/lib/galleries";
import { niceAppointmentLink, niceDesignLink, type NiceDesignLine } from "@/lib/product-catalog";
import { realPhotos } from "@/lib/real-photos";
import lingerie from "@/assets/nice-lingerie.jpg";
import { cn } from "@/lib/utils";

/** Galerías de NiCe por prefijo: altacostura-*, altacostura-taller-*, altacostura-infantil-*, drag-*. Sin fotos no se muestran. */
const couture = galleryFor("altacostura");
const workshop = galleryFor("altacostura-taller");
const kids = galleryFor("altacostura-infantil");
const drags = galleryFor("drag");
/** Portada de Alta Costura: altacostura-4 (vestido fucsia con capa en pasarela). */
const coverPhoto = couture.find(photo => photo.file === "altacostura-4");

type LineImage = { src: string; alt: string; fit: string; portrait?: boolean };
const fromPhoto = (photo: GalleryPhoto): LineImage => ({ src: photo.src, alt: photo.alt, fit: "object-cover", portrait: photo.height > photo.width });

const lines: { id: string; title: string; card: string; text: string; image?: LineImage; design?: NiceDesignLine; appointment?: boolean }[] = [
  { id: "lenceria", title: "Lencería", card: "Diseños exclusivos de lencería.", text: "Diseños exclusivos de lencería.", image: { src: lingerie, alt: "Lencería: propuesta conceptual de diseño", fit: "object-cover" } },
  { id: "drags", title: "DRAGs", card: "Diseños exclusivos para la expresión escénica.", text: "Diseños exclusivos para la expresión escénica.", image: { src: realPhotos.drag.src, alt: realPhotos.drag.alt, fit: "object-contain bg-muted" }, design: "DRAGs" },
  { id: "alta-costura", title: "Alta Costura", card: "Vestidos de gala y diseños a medida.", text: "Vestidos de gala y diseños a medida para tus ocasiones más importantes. Cada pieza nace de una cita con Nicole: tus medidas, tu estilo y el momento que quieres vivir.", image: coverPhoto && fromPhoto(coverPhoto), appointment: true },
];

const DesignButton = ({ line, className }: { line: NiceDesignLine; className?: string }) => <Button variant="hero" size="xl" className={cn("px-6 tracking-normal whitespace-normal h-auto min-h-14 py-4", className)} asChild><a href={niceDesignLink(line)} target="_blank" rel="noopener noreferrer"><MessageCircle />Agenda tu diseño a medida</a></Button>;
const galleryGrid = "sm:grid-cols-3 lg:grid-cols-4";

const CoutureExtras = () => <>
  {couture.length > 0 && <><PhotoGallery photos={couture} label="Galería de Alta Costura" className={cn("mt-8", galleryGrid)} /><DesignButton line="Alta Costura" className="mt-8" /></>}
  <MembershipCTA page="nice" className="mt-16" />
  {workshop.length > 0 && <section aria-labelledby="taller-title" className="mt-16 grid gap-8 md:grid-cols-[1fr_2fr] items-center rounded-lg border border-border bg-background p-6 sm:p-10">
    <div><p className="text-xs text-taupe mb-4">ALTA COSTURA · TALLER</p><h3 id="taller-title" className="font-heading text-3xl sm:text-4xl italic tracking-normal mb-4">Del taller a la pasarela</h3><p className="text-taupe leading-relaxed">Cada pieza se diseña, corta y ajusta a mano en nuestro taller, a la medida de quien la lleva.</p></div>
    <PhotoGallery photos={workshop} label="Fotos del taller de Alta Costura" />
  </section>}
  {kids.length > 0 && <section id="alta-costura-infantil" aria-labelledby="infantil-title" className="mt-16 scroll-mt-24">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8"><div><p className="text-xs text-taupe mb-4">ALTA COSTURA</p><h3 id="infantil-title" className="font-heading text-3xl sm:text-4xl italic tracking-normal mb-3">Alta Costura Infantil</h3><p className="text-taupe leading-relaxed max-w-xl">Vestidos de princesa y de primera comunión, diseñados y confeccionados a medida.</p></div><DesignButton line="Alta Costura Infantil" /></div>
    <PhotoGallery photos={kids} label="Galería de Alta Costura Infantil" className={galleryGrid} />
  </section>}
</>;

const Nice = () => <ProductLayout><ProductHero title="NiCe" subtitle="Diseños exclusivos de Nicole Cevallos" image={realPhotos.drag.src} alt={realPhotos.drag.alt} />
  <section className="px-6 md:px-12 pt-16 md:pt-24"><div className="max-w-7xl mx-auto grid sm:grid-cols-3 gap-4">{lines.map((line, i) => <a key={line.id} href={`#${line.id}`} className="group rounded-lg border border-border bg-background p-6 hover-lift"><p className="text-xs text-rose-dark mb-4">0{i + 1}</p><h2 className="font-heading text-3xl italic tracking-normal mb-2">{line.title}</h2><p className="text-sm text-taupe">{line.card}</p></a>)}</div></section>
  <section className="section-padding"><div className="max-w-7xl mx-auto space-y-16 md:space-y-24">{lines.map((line, index) => {
    const { image } = line;
    return <section key={line.id} id={line.id} aria-labelledby={`${line.id}-title`} className="scroll-mt-24">
      <div className={cn("grid gap-8 md:gap-12 items-center", image && "md:grid-cols-2")}>
        {image && <img src={image.src} alt={image.alt} width={image.portrait ? 900 : 1536} height={image.portrait ? 1200 : 1024} loading="lazy" className={cn("w-full rounded-lg", image.portrait ? "aspect-[4/5] max-h-[80vh]" : "aspect-[4/3]", image.fit, index % 2 === 1 && "md:order-2")} />}
        <div className={cn(!image && "rounded-lg border border-border bg-background p-8 sm:p-12 max-w-3xl")}><p className="text-xs text-taupe mb-4">NICOLE CEVALLOS · DISEÑO EXCLUSIVO</p><h2 id={`${line.id}-title`} className="font-heading text-4xl sm:text-5xl italic tracking-normal mb-6">{line.title}</h2><p className="text-taupe leading-relaxed">{line.text}</p>
          {line.appointment && <Button variant="hero" size="xl" className="mt-8 px-6 tracking-normal whitespace-normal h-auto min-h-14 py-4" asChild><a href={niceAppointmentLink()} target="_blank" rel="noopener noreferrer"><MessageCircle />Agenda tu cita por WhatsApp</a></Button>}
          {line.design && <DesignButton line={line.design} className="mt-8" />}
        </div>
      </div>
      {line.id === "drags" && drags.length > 0 && <PhotoGallery photos={drags} label="Galería de DRAGs" className={cn("mt-8", galleryGrid)} />}
      {line.id === "alta-costura" && <CoutureExtras />}
    </section>;
  })}</div></section></ProductLayout>;
export default Nice;
