import { Check } from "lucide-react";
import { ProductLayout, ProductHero } from "@/components/salamandra/ProductLayout";
import BagQuoteForm from "@/components/salamandra/BagQuoteForm";
import PhotoGallery from "@/components/salamandra/PhotoGallery";
import { Button } from "@/components/ui/button";
import { materials } from "@/lib/product-catalog";
import { galleryFor } from "@/lib/galleries";
import { realPhotos } from "@/lib/real-photos";
import { cn } from "@/lib/utils";
const conditions = ["Pedido mínimo: 100 unidades", "Tamaño personalizable", "Serigrafía a 1 color en 1 lado incluida", "Colores adicionales con costo aparte", "Diseño del cliente", "Confeccionado e impreso a mano", "El precio depende de la cantidad y los colores"];
const CorporateBags = () => <ProductLayout><ProductHero title="Bolsos ecológicos personalizados para tu marca" subtitle="Promociona tu marca mientras cuidas el planeta" image={realPhotos.printingDetail.src} alt={realPhotos.printingDetail.alt} cta="Cotiza tus bolsos" href="#cotiza" />
  <section className="px-6 md:px-12 pt-16 md:pt-24"><div className="max-w-7xl mx-auto"><h2 className="font-heading text-4xl sm:text-5xl italic tracking-normal mb-6">Elige tu material</h2><p className="text-taupe max-w-2xl mb-8">Cuatro materiales, cada uno con sus modelos y medidas. Toca una foto para verla en grande.</p><nav aria-label="Materiales" className="flex flex-wrap gap-3">{materials.map(m => <Button key={m.id} variant="heroOutline" size="sm" className="tracking-normal px-4" asChild><a href={`#${m.id}`}>{m.name}</a></Button>)}</nav></div></section>
  {materials.map((material, i) => { const photos = galleryFor(material.gallery); return <section key={material.id} id={material.id} aria-labelledby={`${material.id}-title`} className={cn("section-padding scroll-mt-20", i % 2 === 1 && "bg-background")}><div className={cn("max-w-7xl mx-auto grid gap-10", photos.length && "lg:grid-cols-5 lg:gap-16")}>
    <div className="lg:col-span-2"><p className="text-xs text-rose-dark mb-4">0{i + 1}</p><h3 id={`${material.id}-title`} className="font-heading text-4xl tracking-normal uppercase mb-6">{material.name}</h3><p className="text-taupe leading-relaxed mb-8">{material.description}</p><dl className="space-y-6 text-sm"><div><dt className="font-medium mb-2">Medidas</dt><dd className="text-taupe leading-relaxed">{material.sizes}</dd></div><div><dt className="font-medium mb-2">Modelos</dt><dd className="text-taupe leading-relaxed">{material.models.map(m => m.model).join(" · ")}</dd></div></dl></div>
    {photos.length > 0 && <div className="lg:col-span-3"><PhotoGallery photos={photos} label={`Galería de bolsos de ${material.name.toLowerCase()}`} className="sm:grid-cols-2 xl:grid-cols-3" /></div>}
  </div></section>; })}
  <section className="section-padding bg-secondary"><div className="max-w-7xl mx-auto"><h2 className="font-heading text-4xl italic tracking-normal mb-8">Hechos para tu marca</h2><ul className="grid sm:grid-cols-2 gap-5">{conditions.map(condition => <li key={condition} className="flex gap-3 text-taupe"><Check className="w-5 h-5 text-rose-dark shrink-0" />{condition}</li>)}</ul></div></section><BagQuoteForm />
</ProductLayout>;
export default CorporateBags;
