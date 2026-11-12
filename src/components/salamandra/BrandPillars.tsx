import { Leaf, Palette, Scissors } from "lucide-react";
const pillars = [
  { Icon: Leaf, name: "Materiales sostenibles", text: "Cambrella biodegradable, algodón 100% orgánico y yute. Materiales elegidos con respeto por nuestro planeta." },
  { Icon: Palette, name: "Color con estrategia", text: "Colores que hablan de ti, de tu marca y de lo que quieres comunicar." },
  { Icon: Scissors, name: "Manos ecuatorianas", text: "Diseño y confección artesanal en Ecuador. El cuidado de cada detalle, desde la idea hasta la última puntada." },
];
const BrandPillars = () => (
  <section className="bg-secondary section-padding" aria-labelledby="pillars-title"><div className="max-w-7xl mx-auto"><p className="text-xs text-taupe text-center mb-4">NUESTRA ESENCIA</p><h2 id="pillars-title" className="font-heading text-4xl sm:text-5xl italic tracking-normal text-center text-charcoal mb-12">Por qué Salamandra</h2><div className="grid md:grid-cols-3 gap-10 md:gap-12">{pillars.map(({ Icon, name, text }) => <div key={name} className="border-t border-charcoal/20 pt-6"><Icon className="w-6 h-6 text-rose-dark mb-6" strokeWidth={1.5} /><h3 className="font-heading text-2xl tracking-normal text-charcoal mb-3">{name}</h3><p className="text-sm text-taupe leading-relaxed">{text}</p></div>)}</div></div></section>
);
export default BrandPillars;