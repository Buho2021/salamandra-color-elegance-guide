import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Check, Shield, Download, BookOpen } from "lucide-react";

const PricingSectionEN = () => {
  return (
    <section className="section-padding bg-gradient-to-b from-background via-rose/10 to-background">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-4">
            Invest in your image
          </h2>
          <p className="text-taupe text-lg max-w-xl mx-auto">
            A minimal investment for maximum impact on your professional presence
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <div className="bg-background rounded-3xl p-8 lg:p-12 elegant-shadow border border-border/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose/30 rounded-bl-full" />
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <span className="inline-block px-4 py-1 bg-lemon text-charcoal text-sm font-medium rounded-full mb-4">
                  Instant Access
                </span>
                
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="font-heading text-6xl lg:text-7xl font-semibold text-charcoal">$20</span>
                  <span className="text-taupe text-lg">USD</span>
                </div>
                
                <p className="text-taupe">One-time payment • No subscriptions</p>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  "Complete high-quality PDF manual",
                  "50+ professional color combinations",
                  "Colors That Communicate Guide",
                  "Free lifetime updates",
                  "Instant access after purchase",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-rose-dark flex-shrink-0 mt-0.5" />
                    <span className="text-charcoal">{item}</span>
                  </li>
                ))}
              </ul>

              <Button variant="hero" size="xl" className="w-full mb-6" asChild>
                <a href="https://pay.hotmart.com/T104574792X?checkoutMode=10">Buy Now</a>
              </Button>

              <div className="flex items-center justify-center gap-6 text-sm text-taupe">
                <span className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4" />
                  Secure payment
                </span>
                <span className="flex items-center gap-1.5">
                  <Download className="w-4 h-4" />
                  Instant download
                </span>
              </div>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-capri/50 rounded-full">
              <BookOpen className="w-5 h-5 text-charcoal" />
              <span className="text-charcoal font-medium">7-day satisfaction guarantee</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSectionEN;
