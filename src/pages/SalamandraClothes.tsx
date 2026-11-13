import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { ProductLayout, ProductHero } from "@/components/salamandra/ProductLayout";
import PhotoGallery from "@/components/salamandra/PhotoGallery";
import UpcyclingFeature from "@/components/salamandra/UpcyclingFeature";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { hoodies, sizes, hoodieLink, salamandraJacket, jacketLink } from "@/lib/product-catalog";
import { galleryFor, type GalleryGroup } from "@/lib/galleries";
import { realPhotos } from "@/lib/real-photos";
import mecha1 from "@/assets/mecha-1.jpg";
import mecha2 from "@/assets/mecha-2.jpg";
import colosal from "@/assets/colosal-titan.jpg";
import toxic from "@/assets/toxic-shield.jpg";
const images = [mecha1, mecha2, colosal, toxic];
const jacketPhotos = [realPhotos.jacketMannequin, realPhotos.jacketBack, realPhotos.jacketDetail];
const clothesGalleries: { group: GalleryGroup; label: string; variant: "studio" | "mosaic" }[] = [
  { group: "clothes-coleccion", label: "Colección Salamandra", variant: "studio" },
  { group: "clothes-disenos", label: "Diseños gráficos", variant: "studio" },
  { group: "clothes-lifestyle", label: "En la calle", variant: "mosaic" },
];
const ClothesGalleries = () => {
  const tabs = clothesGalleries.map(g => ({ ...g, photos: galleryFor(g.group) })).filter(g => g.photos.length);
  if (!tabs.length) return null;
  return <section className="section-padding" aria-labelledby="clothes-galleries-title"><div className="max-w-7xl mx-auto"><h2 id="clothes-galleries-title" className="font-heading text-4xl sm:text-5xl italic tracking-normal mb-8">Galerías</h2><Tabs defaultValue={tabs[0].group}><TabsList className="h-auto flex-wrap justify-start gap-2 bg-transparent p-0 mb-8">{tabs.map(t => <TabsTrigger key={t.group} value={t.group} className="rounded-full border border-border px-5 py-2 data-[state=active]:bg-foreground data-[state=active]:text-background">{t.label}</TabsTrigger>)}</TabsList>{tabs.map(t => <TabsContent key={t.group} value={t.group}><PhotoGallery photos={t.photos} label={t.label} variant={t.variant} className={t.variant === "studio" ? "sm:grid-cols-3 lg:grid-cols-4" : "lg:columns-3"} /></TabsContent>)}</Tabs></div></section>;
};
const HoodieCard = ({ hoodie, image }: { hoodie: typeof hoodies[number]; image: string }) => {
  const [size, setSize] = useState<string>("M");
  return <article className="bg-background rounded-lg border border-border overflow-hidden"><img src={image} alt={`${hoodie.name}: imagen conceptual generada`} loading="lazy" width={384} height={809} className="w-full aspect-[3/4] object-contain bg-cream" /><div className="p-6"><div className="flex justify-between gap-3 items-start"><h2 className="font-heading text-3xl italic tracking-normal">{hoodie.name}</h2><p className="text-sm font-medium shrink-0 pt-2">{hoodie.price} USD</p></div><p className="text-sm text-taupe mt-3 mb-6">{hoodie.description}</p><fieldset className="mb-6"><legend className="text-sm mb-3">Talla</legend><div className="flex flex-wrap gap-2">{sizes.map(s => <Button key={s} variant={size === s ? "hero" : "heroOutline"} size="sm" className="tracking-normal" aria-pressed={size === s} onClick={() => setSize(s)}>{s}</Button>)}</div></fieldset><Button variant="hero" className="w-full tracking-normal" asChild><a href={hoodieLink(hoodie.name, size)} target="_blank" rel="noopener noreferrer"><MessageCircle />Pedir por WhatsApp</a></Button></div></article>;
};
const jacketGallery = jacketPhotos.map((photo, i) => ({ ...photo, file: `chaqueta-salamandra-${i}`, group: "clothes-coleccion" as const }));
const SalamandraClothes = () => <ProductLayout><ProductHero title="Salamandra Clothes" subtitle="Upcycling: alargar la vida de cada prenda. Streetwear con una nueva historia." image={realPhotos.jacketFront.src} alt={realPhotos.jacketFront.alt} />
  <ClothesGalleries />
  <section className="section-padding"><div className="max-w-7xl mx-auto"><article className="border-b border-border pb-12 mb-12"><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6"><div><h2 className="font-heading text-3xl italic tracking-normal">{salamandraJacket.name}</h2><p className="text-taupe mt-3">{salamandraJacket.price}</p></div><Button variant="hero" className="tracking-normal" asChild><a href={jacketLink()} target="_blank" rel="noopener noreferrer"><MessageCircle />Pedir por WhatsApp</a></Button></div><PhotoGallery photos={jacketGallery} label={`Fotos de la ${salamandraJacket.name}`} className="grid-cols-1 sm:grid-cols-3 mt-8 [&_img]:aspect-[3/4]" /></article><div className="flex flex-col sm:flex-row justify-between gap-6 mb-10"><h2 className="font-heading text-4xl italic tracking-normal">Upcycling meets Streetwear</h2><p className="text-xs text-taupe max-w-xs">Imágenes conceptuales generadas. Diseño final por confirmar al realizar tu pedido.</p></div><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{hoodies.map((hoodie, i) => <HoodieCard key={hoodie.id} hoodie={hoodie} image={images[i]} />)}</div></div></section>
  <UpcyclingFeature />
</ProductLayout>;
export default SalamandraClothes;
