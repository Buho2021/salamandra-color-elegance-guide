import { MessageCircle } from "lucide-react";
import { ProductLayout, ProductHero } from "@/components/salamandra/ProductLayout";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/product-catalog";
import { realPhotos } from "@/lib/real-photos";
import PhotoGallery from "@/components/salamandra/PhotoGallery";
import { galleryFor } from "@/lib/galleries";
import sport from "@/assets/keychains-sport.jpg";
import rock from "@/assets/keychains-rock.jpg";
const lines = [{ name: "Deportivos", image: sport, text: "Para hinchas del fútbol ecuatoriano. Materiales ecológicos de alta resistencia." }, { name: "Rockeros", image: rock, text: "Leyendas del rock, con placa imantada para la refri." }];
/** Galería Deportivos (llavero-futbol-*): no se muestra mientras no haya fotos. */
const SportGallery = () => {
  const photos = galleryFor("llavero-futbol");
  if (!photos.length) return null;
  return <section className="px-6 md:px-12 pb-16 md:pb-24" aria-labelledby="deportivos-galeria"><div className="max-w-7xl mx-auto"><h2 id="deportivos-galeria" className="font-heading text-4xl italic tracking-normal mb-8">Deportivos en detalle</h2><PhotoGallery photos={photos} label="Galería de llaveros deportivos" className="sm:grid-cols-3 lg:grid-cols-4" /></div></section>;
};
const EcologicalAccessories = () => <ProductLayout><ProductHero title="Llaveros ecológicos" subtitle="Más que un accesorio, es una extensión de tu personalidad" image={realPhotos.process.src} alt={realPhotos.process.alt} /><section className="section-padding"><div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">{lines.map(line => <article key={line.name} className="bg-background rounded-lg overflow-hidden border border-border"><img src={line.image} alt={`Llaveros ${line.name.toLowerCase()}: imagen conceptual`} width={1536} height={1024} loading="lazy" className={`w-full aspect-[4/3] object-cover ${line.name === "Deportivos" ? "object-left" : "object-right"}`} /><div className="p-6 sm:p-8"><h2 className="font-heading text-3xl italic tracking-normal mb-4">{line.name}</h2><p className="text-taupe leading-relaxed mb-6">{line.text}</p><Button variant="hero" size="xl" className="px-6 tracking-normal" asChild><a href={whatsappLink(`Hola Salamandra, quiero pedir llaveros ${line.name.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer"><MessageCircle />Pedir por WhatsApp</a></Button></div></article>)}</div></section><SportGallery /></ProductLayout>;
export default EcologicalAccessories;