import { MessageCircle } from "lucide-react";
import { ProductLayout, ProductHero } from "@/components/salamandra/ProductLayout";
import { Button } from "@/components/ui/button";
import { keychainLines, keychainLink } from "@/lib/product-catalog";
import { realPhotos } from "@/lib/real-photos";
import PhotoGallery from "@/components/salamandra/PhotoGallery";
import { galleryFor } from "@/lib/galleries";
import { cn } from "@/lib/utils";
import sport from "@/assets/keychains-sport.jpg";
import rock from "@/assets/keychains-rock.jpg";

/** Imagen conceptual de respaldo mientras una línea no tiene fotos propias. */
const fallback = { deportivos: { src: sport, fit: "object-left" }, rockeros: { src: rock, fit: "object-right" } } as const;
const lines = keychainLines.map(line => {
  const photos = galleryFor(line.group);
  const main = photos[0];
  const image = main
    ? { src: main.src, alt: main.alt, fit: "object-cover" }
    : { src: fallback[line.id].src, alt: `Llaveros ${line.name.toLowerCase()}: imagen conceptual`, fit: cn("object-cover", fallback[line.id].fit) };
  return { ...line, photos, image };
});
type Line = typeof lines[number];

const OrderButton = ({ line, label }: { line: Line; label: string }) => <Button variant="hero" size="xl" className="px-6 tracking-normal" asChild><a href={keychainLink(line.name)} target="_blank" rel="noopener noreferrer"><MessageCircle />{label}</a></Button>;

/** Galería de cada línea (llavero-futbol-*, llavero-rock-*): no se muestra mientras no haya fotos. */
const LineGallery = ({ line }: { line: Line }) => {
  if (!line.photos.length) return null;
  return <section id={`${line.id}-galeria`} className="px-6 md:px-12 pb-16 md:pb-24 scroll-mt-24" aria-labelledby={`${line.id}-galeria-title`}><div className="max-w-7xl mx-auto">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8"><div><h2 id={`${line.id}-galeria-title`} className="font-heading text-4xl italic tracking-normal mb-3">{line.name}</h2><p className="text-taupe leading-relaxed max-w-xl">{line.text}</p></div><OrderButton line={line} label="Pide el tuyo" /></div>
    <PhotoGallery photos={line.photos} label={`Galería de llaveros ${line.name.toLowerCase()}`} className="sm:grid-cols-3 lg:grid-cols-4" />
  </div></section>;
};

const EcologicalAccessories = () => <ProductLayout>
  <ProductHero title="Llaveros ecológicos" subtitle="Más que un accesorio, es una extensión de tu personalidad" image={realPhotos.process.src} alt={realPhotos.process.alt} />
  <section className="section-padding"><div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">{lines.map(line => <article key={line.id} className="bg-background rounded-lg overflow-hidden border border-border">
    <img src={line.image.src} alt={line.image.alt} width={1536} height={1024} loading="lazy" className={cn("w-full aspect-[4/3]", line.image.fit)} />
    <div className="p-6 sm:p-8"><h2 className="font-heading text-3xl italic tracking-normal mb-4">{line.name}</h2><p className="text-taupe leading-relaxed mb-6">{line.text}</p><div className="flex flex-wrap items-center gap-4"><OrderButton line={line} label="Pedir por WhatsApp" />{line.photos.length > 0 && <Button variant="link" className="px-0" asChild><a href={`#${line.id}-galeria`}>Ver galería</a></Button>}</div></div>
  </article>)}</div></section>
  {lines.map(line => <LineGallery key={line.id} line={line} />)}
</ProductLayout>;
export default EcologicalAccessories;
