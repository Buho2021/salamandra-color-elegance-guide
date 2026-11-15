import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import color from "@/assets/color-consulting-studio.jpg";
import events from "@/assets/salamandra-eventos.jpg";
import { realPhotos } from "@/lib/real-photos";
import { corporateBags } from "@/lib/salamandra";

const lines = [
  { name: "Moda consciente", eyebrow: "01 / Crear sin desperdiciar", phrase: `Bolsos ecológicos personalizados para empresas desde ${corporateBags.minimumUnits} unidades, hoodies upcycling y llaveros.`, path: "/moda-consciente", image: realPhotos.juteTote.src, alt: realPhotos.juteTote.alt, cta: "Conoce nuestra moda" },
  { name: "Asesoría de color", eyebrow: "02 / Vestir con intención", phrase: "Descubre los colores que comunican quién eres.", path: "/asesoria-de-color", image: color, alt: "Estudio de asesoría de color con telas y paletas", cta: "Encuentra tu paleta" },
  { name: "Salamandra Eventos", eyebrow: "03 / Momentos que conectan", phrase: "Desfiles, pasarelas, ferias, teatro y conciertos.", path: "/eventos", image: events, alt: "Pasarela de moda en un patio ecuatoriano", cta: "Explora nuestros eventos" },
  { name: "NiCe", eyebrow: "04 / Una firma, tu esencia", phrase: "Diseños exclusivos de Nicole Cevallos.", path: "/nice", image: realPhotos.drag.src, alt: realPhotos.drag.alt, cta: "Descubre NiCe" },
];
const BrandLines = () => (
  <section id="universo-salamandra" className="bg-cream section-padding scroll-mt-20" aria-labelledby="lines-title">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12"><p className="text-xs text-taupe mb-4">EL UNIVERSO SALAMANDRA</p><h2 id="lines-title" className="font-heading text-4xl sm:text-5xl italic tracking-normal text-charcoal">Un propósito, muchas formas.</h2></div>
      <div className="space-y-8">{lines.map((line, index) => <article key={line.name} className="grid md:grid-cols-2 bg-background rounded-lg overflow-hidden elegant-shadow">
        <Link to={line.path} className={`block overflow-hidden group ${index % 2 ? "md:order-2" : ""}`} aria-label={line.name}><img src={line.image} alt={line.alt} loading="lazy" width={1536} height={1024} className={`w-full h-full aspect-[4/3] ${line.name === "NiCe" ? "object-contain bg-muted" : line.name === "Moda consciente" ? "object-contain bg-overlay" : "object-cover"} motion-safe:group-hover:scale-105 transition-transform duration-500`} /></Link>
        <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-center items-start"><p className="text-xs text-taupe mb-6">{line.eyebrow}</p><h3 className="font-heading text-3xl sm:text-4xl italic tracking-normal text-charcoal mb-4">{line.name}</h3><p className="text-taupe text-base leading-relaxed max-w-md mb-6">{line.phrase}</p><Button variant="link" className="px-0 h-auto text-sm tracking-normal" asChild><Link to={line.path}>{line.cta}<ArrowUpRight /></Link></Button></div>
      </article>)}</div>
    </div>
  </section>
);
export default BrandLines;