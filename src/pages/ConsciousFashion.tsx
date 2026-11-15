import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ProductLayout, ProductHero } from "@/components/salamandra/ProductLayout";
import { Button } from "@/components/ui/button";
import accessories from "@/assets/ecological-keychains.jpg";
import { realPhotos } from "@/lib/real-photos";
import UpcyclingFeature from "@/components/salamandra/UpcyclingFeature";
import MembershipCTA from "@/components/salamandra/MembershipCTA";
const lines = [
  { title: "Bolsos para empresas", text: "Bolsos ecológicos personalizados para tu marca. Desde 100 unidades.", path: "/moda-consciente/bolsos-empresas", image: realPhotos.juteTote.src, alt: realPhotos.juteTote.alt, contain: true },
  { title: "Accesorios", text: "Llaveros ecológicos con personalidad. Deportivos y Rockeros.", path: "/moda-consciente/accesorios", image: accessories, alt: "Llaveros ecológicos deportivos y rockeros de Salamandra", contain: false },
  { title: "Salamandra Clothes", text: "Upcycling y Streetwear. Una nueva vida para cada prenda.", path: "/moda-consciente/salamandra-clothes", image: realPhotos.jacketMannequin.src, alt: realPhotos.jacketMannequin.alt, contain: true },
  { title: "NiCe", text: "Diseños exclusivos de Nicole Cevallos. Lencería, DRAGs y Alta Costura.", path: "/nice", image: realPhotos.drag.src, alt: realPhotos.drag.alt, contain: true },
];
const ConsciousFashion = () => <ProductLayout><ProductHero title="Moda consciente" subtitle="Diseño ecuatoriano que transforma materiales en nuevas posibilidades." image={realPhotos.process.src} alt={realPhotos.process.alt} /><section className="section-padding"><div className="max-w-7xl mx-auto grid sm:grid-cols-2 gap-8">{lines.map(line => <article key={line.path} className="rounded-lg overflow-hidden bg-background border border-border"><Link to={line.path} aria-label={line.title}><img src={line.image} alt={line.alt} width={1536} height={1024} loading="lazy" className={`w-full aspect-[4/3] ${line.contain ? "object-contain bg-overlay" : "object-cover"}`} /></Link><div className="p-6 sm:p-8"><h2 className="font-heading text-3xl italic tracking-normal mb-3">{line.title}</h2><p className="text-taupe leading-relaxed mb-6">{line.text}</p><Button variant="link" className="px-0" asChild><Link to={line.path}>Descubrir<ArrowUpRight /></Link></Button></div></article>)}</div><div className="max-w-7xl mx-auto mt-16"><MembershipCTA page="moda-consciente" /></div></section><UpcyclingFeature showClothesLink /></ProductLayout>;
export default ConsciousFashion;