import { motion } from "framer-motion";

const WhySectionEN = () => {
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
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-6">
            Why this manual?
          </h2>
          
          <p className="text-lg text-taupe leading-relaxed mb-8">
            We know that choosing what to wear every morning can be overwhelming. 
            Trends change, colors don't always match, and finding 
            your professional style feels like an endless task.
          </p>
          
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { number: "01", text: "Women who project Authority and Confidence" },
              { number: "02", text: "Proven and elegant combinations" },
              { number: "03", text: "Stand out with elegance" },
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

export default WhySectionEN;
