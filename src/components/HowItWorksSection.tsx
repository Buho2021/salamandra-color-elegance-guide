import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Palette, Shirt, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { useEditorialFonts } from "@/hooks/use-editorial-fonts";

const steps = [
  { number: "01", icon: Palette, title: "Descubre tu paleta", text: "Responde el quiz gratuito de estilo y color (3 minutos) y descubre tu categoría: Autoridad, Acogimiento, Delicadeza, Sensualidad o Modernidad." },
  { number: "02", icon: Shirt, title: "Recibe tu cápsula", text: "Accede a tu cápsula personalizada de 10 piezas, looks para cada ocasión (diario, oficina, citas, fiesta, viaje) y recomendaciones de accesorios — incluyendo la compatibilidad con tu signo zodiacal." },
  { number: "03", icon: RefreshCw, title: "Renuévate cada mes", text: "Cada mes desbloqueas una nueva Guía del Mes con piezas, looks y accesorios frescos, para que tu estilo nunca se quede quieto." },
];

const HowItWorksSection = () => {
  useEditorialFonts();
  const reducedMotion = useReducedMotion();
  return (
    <section className="section-padding bg-background" aria-labelledby="how-it-works-heading">
      <div className="container-narrow">
        <div className="text-center mb-12 sm:mb-16">
          <p className="showcase-mono showcase-wine text-xs mb-4">Cómo funciona</p>
          <h2 id="how-it-works-heading" className="showcase-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal">Tu estilo, en 3 pasos</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {steps.map(({ number, icon: Icon, title, text }, index) => (
            <motion.article key={number} initial={reducedMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="min-w-0 border-t border-border pt-6">
              <div className="flex items-center justify-between mb-6">
                <span className="showcase-mono showcase-gold text-5xl leading-none">{number}</span>
                <Icon aria-hidden="true" className="showcase-wine" size={26} strokeWidth={1.4} />
              </div>
              <h3 className="showcase-serif text-2xl text-charcoal mb-4">{title}</h3>
              <p className="text-taupe leading-relaxed text-sm">{text}</p>
            </motion.article>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button variant="hero" size="xl" className="max-w-full whitespace-normal h-auto min-h-14 py-4 px-6 sm:px-10" asChild>
            <Link to="/quiz">Empieza con el quiz gratis <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;