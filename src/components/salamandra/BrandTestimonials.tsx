import { Quote } from "lucide-react";
const examples = [
  { text: "Buscábamos un regalo que representara nuestros valores. Los bolsos fueron una forma de llevar nuestro propósito más lejos.", category: "Bolsos para empresas" },
  { text: "Entender mi paleta cambió la forma en que elijo mi ropa. Ahora siento que mis colores también cuentan mi historia.", category: "Asesoría de color" },
  { text: "Cada detalle hizo del evento una experiencia especial. Diseño, creatividad y una conexión auténtica con las personas.", category: "Salamandra Eventos" },
];
const BrandTestimonials = () => (
  <section className="bg-cream section-padding" aria-labelledby="testimonials-title"><div className="max-w-7xl mx-auto"><p className="text-xs text-taupe text-center mb-4">VOCES DE NUESTRO UNIVERSO</p><h2 id="testimonials-title" className="font-heading text-4xl sm:text-5xl italic tracking-normal text-charcoal text-center mb-12">Historias con propósito</h2><div className="grid md:grid-cols-3 gap-6">{examples.map(example => <article key={example.category} className="bg-background border border-border rounded-lg p-6 sm:p-8 flex flex-col"><p className="text-xs font-medium text-rose-dark mb-6">Testimonio de ejemplo</p><Quote className="text-rose-dark w-6 h-6 mb-4" strokeWidth={1} /><blockquote className="font-heading text-2xl italic tracking-normal text-charcoal leading-relaxed flex-1">“{example.text}”</blockquote><p className="text-xs text-taupe border-t border-border pt-5 mt-6">{example.category}</p></article>)}</div></div></section>
);
export default BrandTestimonials;