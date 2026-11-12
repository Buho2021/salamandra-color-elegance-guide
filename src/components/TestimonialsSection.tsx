import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useEditorialFonts } from "@/hooks/use-editorial-fonts";

type Testimonial = {
  quote: string;
  name: string;
  label: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "El quiz es súper práctico, nada cansón como otros que he probado. Desde el inicio me engancharon las recomendaciones y la parte de mi signo zodiacal — se siente hecho a tu medida.",
    name: "Paulina",
    label: "Probó el quiz",
  },
  {
    quote:
      "Las prendas de las cápsulas son hermosas, se nota que están seleccionadas con criterio profesional y estándares internacionales. Eso le da mucha categoría y elegancia a todo.",
    name: "Fiorella",
    label: "Probó el quiz",
  },
];

const TestimonialsSection = () => {
  useEditorialFonts();

  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="showcase-mono text-xs tracking-[0.3em] uppercase showcase-gold mb-4">
            Lo que dicen quienes ya lo probaron
          </p>
          <h2 className="showcase-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal">
            Testimonios
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.figure
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="bg-cream rounded-2xl p-8 border border-border/50 elegant-shadow flex flex-col"
            >
              <Quote className="w-6 h-6 showcase-gold mb-4" aria-hidden="true" />
              <blockquote className="text-charcoal leading-relaxed flex-1">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <span className="showcase-mono text-sm tracking-wide text-charcoal block">
                  {testimonial.name}
                </span>
                <span className="showcase-mono text-xs tracking-[0.2em] uppercase text-taupe">
                  {testimonial.label}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
