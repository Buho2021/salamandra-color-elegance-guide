import { motion } from "framer-motion";
import { Button } from "../ui/button";
import heroImage from "@/assets/hero-image.jpg";

const HeroSectionEN = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-lemon via-background to-rose/30" />
      
      <div className="absolute top-32 right-10 w-32 h-32 rounded-full bg-capri/40 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-rose/30 blur-3xl" />
      
      <div className="container-narrow mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <motion.span
              className="inline-block px-4 py-1.5 bg-rose/60 text-charcoal text-sm font-medium rounded-full mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Digital Style Guide
            </motion.span>
            
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium text-charcoal leading-tight mb-6">
              Project a
              <span className="block text-taupe italic">professional & elegant image</span>
            </h1>
            
            <p className="text-lg text-taupe max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Discover clear, visual, and easy-to-apply color combinations 
              designed for professional women who want to dress with confidence and sophistication.
            </p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button variant="hero" size="xl" asChild>
                <a href="https://pay.hotmart.com/T104574792X?checkoutMode=10">Get My Manual</a>
              </Button>
            </motion.div>
          </motion.div>
          
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <div className="relative rounded-2xl overflow-hidden elegant-shadow">
              <img src={heroImage} alt="Elegant professional woman" className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/10 to-transparent" />
            </div>
            
            <motion.div
              className="absolute -bottom-4 -left-4 bg-background rounded-xl p-4 elegant-shadow"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-1">
                  <div className="w-6 h-6 rounded-full bg-rose border-2 border-background" />
                  <div className="w-6 h-6 rounded-full bg-capri border-2 border-background" />
                  <div className="w-6 h-6 rounded-full bg-lemon border-2 border-background" />
                </div>
                <span className="text-sm font-medium text-charcoal">50+ combinations</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionEN;
