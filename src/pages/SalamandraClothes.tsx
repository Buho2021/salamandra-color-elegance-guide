import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { ProductLayout, ProductHero } from "@/components/salamandra/ProductLayout";
import { Button } from "@/components/ui/button";
import { hoodies, sizes, hoodieLink, salamandraJacket, jacketLink } from "@/lib/product-catalog";
import { realPhotos } from "@/lib/real-photos";
import collection from "@/assets/hoodie-collection.jpg";
import mecha1 from "@/assets/mecha-1.jpg";
import mecha2 from "@/assets/mecha-2.jpg";
import colosal from "@/assets/colosal-titan.jpg";
import toxic from "@/assets/toxic-shield.jpg";
const images = [mecha1, mecha2, colosal, toxic];
const HoodieCard = ({ hoodie, image }: { hoodie: typeof hoodies[number]; image: string }) => {
  const [size, setSize] = useState<string>("M");
  return <article className="bg-background rounded-lg border border-border overflow-hidden"><img src={image} alt={`${hoodie.name}: imagen conceptual generada`} loading="lazy" width={384} height={809} className="w-full aspect-[3/4] object-contain bg-cream" /><div className="p-6"><div className="flex justify-between gap-3 items-start"><h2 className="font-heading text-3xl italic tracking-normal">{hoodie.name}</h2><p className="text-sm font-medium shrink-0 pt-2">{hoodie.price} USD</p></div><p className="text-sm text-taupe mt-3 mb-6">{hoodie.description}</p><fieldset className="mb-6"><legend className="text-sm mb-3">Talla</legend><div className="flex flex-wrap gap-2">{sizes.map(s => <Button key={s} variant={size === s ? "hero" : "heroOutline"} size="sm" className="tracking-normal" aria-pressed={size === s} onClick={() => setSize(s)}>{s}</Button>)}</div></fieldset><Button variant="hero" className="w-full tracking-normal" asChild><a href={hoodieLink(hoodie.name, size)} target="_blank" rel="noopener noreferrer"><MessageCircle />Pedir por WhatsApp</a></Button></div></article>;
};
const SalamandraClothes = () => <ProductLayout><ProductHero title="Salamandra Clothes" subtitle="Upcycling: alargar la vida de cada prenda. Streetwear con una nueva historia." image={collection} alt="Colección conceptual de cuatro hoodies upcycling" />
  <section className="section-padding bg-secondary"><div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center"><div><h2 className="font-heading text-4xl italic tracking-normal mb-6">Upcycling</h2><p className="text-taupe leading-relaxed">Alargar la vida de cada prenda.</p></div><img src={realPhotos.upcycling.src} alt={realPhotos.upcycling.alt} width={933} height={1400} loading="lazy" className="w-full max-w-md mx-auto aspect-[3/4] object-contain rounded-lg" /></div></section>
  <section className="section-padding"><div className="max-w-7xl mx-auto"><article className="border-b border-border pb-12 mb-12"><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6"><div><h2 className="font-heading text-3xl italic tracking-normal">{salamandraJacket.name}</h2><p className="text-taupe mt-3">{salamandraJacket.price}</p></div><Button variant="hero" className="tracking-normal" asChild><a href={jacketLink()} target="_blank" rel="noopener noreferrer"><MessageCircle />Pedir por WhatsApp</a></Button></div></article><div className="flex flex-col sm:flex-row justify-between gap-6 mb-10"><h2 className="font-heading text-4xl italic tracking-normal">Upcycling meets Streetwear</h2><p className="text-xs text-taupe max-w-xs">Imágenes conceptuales generadas. Diseño final por confirmar al realizar tu pedido.</p></div><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{hoodies.map((hoodie, i) => <HoodieCard key={hoodie.id} hoodie={hoodie} image={images[i]} />)}</div></div></section></ProductLayout>;
export default SalamandraClothes;