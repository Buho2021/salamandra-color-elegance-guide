import { motion } from "framer-motion";
import { Sparkles, Briefcase, Leaf, Gem } from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Clear and visual combinations",
    description: "Step-by-step guides that are easy to apply, with no complications or prior knowledge needed.",
    color: "bg-rose",
  },
  {
    icon: Briefcase,
    title: "For professional women",
    description: "Specifically designed for the modern workplace and corporate events.",
    color: "bg-capri",
  },
  {
    icon: Leaf,
    title: "Eco-friendly options",
    description: "Recommendations of mostly sustainable and conscious products and brands.",
    color: "bg-lemon",
  },
  {
    icon: Gem,
    title: "Colors that communicate",
    description: "A clear, practical, and adaptable color guide.",
    color: "bg-rose",
  },
];

const BenefitsSectionEN = () => {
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
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-4">
            What you'll find inside
          </h2>
          <p className="text-taupe text-lg max-w-2xl mx-auto">
            A complete manual that transforms the way you dress every day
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
              
              <h3 className="font-heading text-xl font-semibold text-charcoal mb-3">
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

export default BenefitsSectionEN;
