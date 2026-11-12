import { motion } from "framer-motion";

const WhySection = () => {
  return (
    <section className="section-padding bg-cream">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-2">
            ¿Por qué esta membresía?
          </h2>
          
          <p className="text-lg text-taupe leading-relaxed mb-2">
            Sabemos que elegir qué ponerte cada mañana puede ser abrumador. Por eso, cada mes recibes inspiración práctica y personalizada para combinar colores, prendas y accesorios con seguridad.
          </p>
          
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { number: "01", text: "Proyecta autoridad y confianza" },
              { number: "02", text: "Combina con intención" },
              { number: "03", text: "Destaca con elegancia" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-background rounded-xl p-6 elegant-shadow hover-lift"
              >
                <span className="font-heading text-4xl font-light text-rose-dark">{item.number}</span>
                <p className="mt-2 text-charcoal font-medium">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhySection;
