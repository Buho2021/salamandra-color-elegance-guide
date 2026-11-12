import { motion } from "framer-motion";

const ProductSectionEN = () => {
  return (
    <section className="section-padding bg-gradient-to-b from-cream to-background overflow-hidden">
      <div className="container-narrow mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <motion.img
                alt="Color & Style Manual preview"
                className="w-full max-w-md mx-auto"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                src="/lovable-uploads/2278be50-c2f8-4096-8915-2900e4b1da62.png"
              />
              
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-rose/50 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-capri/50 rounded-full blur-2xl" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-6">
              A visual guide that
              <span className="block italic text-taupe">transforms your image</span>
            </h2>
            
            <ul className="space-y-4 mb-8">
              {[
                "Over 50 color combinations that communicate",
                "Step-by-step visual guides",
                "Clothing and accessory recommendations",
                "Colors that communicate guide",
                "Style tips for every work occasion",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="w-2 h-2 mt-2 rounded-full bg-rose-dark flex-shrink-0" />
                  <span className="text-taupe">{item}</span>
                </motion.li>
              ))}
            </ul>
            
            <div className="flex items-center gap-4 text-sm text-taupe">
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded bg-lemon" />
                PDF Format
              </span>
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded bg-capri" />
                Instant access
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductSectionEN;
