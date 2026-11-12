import { motion } from "framer-motion";
import { Sparkles, Briefcase, Leaf, Gem } from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Quiz de estilo personalizado",
    description: "Descubre tus preferencias y recibe recomendaciones alineadas con tu estilo, rutina y objetivos.",
    color: "bg-rose",
  },
  {
    icon: Briefcase,
    title: "Outfits nuevos cada mes",
    description: "Combinaciones visuales y fáciles de aplicar para el trabajo, reuniones y momentos cotidianos.",
    color: "bg-capri",
  },
  {
    icon: Leaf,
    title: "Accesorios a juego",
    description: "Guías para elegir zapatos, bolsos, joyas y complementos que eleven cada outfit.",
    color: "bg-lemon",
  },
  {
    icon: Gem,
    title: "Contenido y comunidad",
    description: "Actualizaciones continuas y acceso a una comunidad de mujeres que crecen juntas en estilo y seguridad.",
    color: "bg-rose",
  },
];

const BenefitsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-2">
            Todo lo que recibirás
          </h2>
          <p className="text-taupe text-lg max-w-2xl mx-auto">
            Una experiencia mensual que evoluciona contigo y transforma la manera en que te vistes cada día
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-card rounded-2xl p-8 elegant-shadow hover-lift"
            >
              <div className={`w-14 h-14 ${benefit.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <benefit.icon className="w-7 h-7 text-charcoal" />
              </div>
              
              <h3 className="font-heading text-xl font-semibold text-charcoal mb-1">
                {benefit.title}
              </h3>
              <p className="text-taupe leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
