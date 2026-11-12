import { motion } from "framer-motion";
import coverImage from "@/assets/colores-que-comunican-portada.png";
const features = [
  "Quiz de estilo personalizado",
  "Combinaciones de outfits mensuales",
  "Guía de accesorios para cada outfit",
  "Actualizaciones continuas de contenido",
  "Acceso a la comunidad",
];

const ProductSection = () => {
  return <section className="section-padding bg-gradient-to-b from-cream to-background overflow-hidden">
      <div className="container-narrow mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Mockup */}
          <motion.div initial={{
          opacity: 0,
          x: -40
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true,
          margin: "-100px"
        }} transition={{
          duration: 0.8
        }} className="relative">
            <div className="relative">
              <motion.img alt="Portada de Colores que Comunican" className="w-full max-w-md mx-auto" animate={{
              y: [0, -15, 0]
            }} transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }} src={coverImage} />
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-rose/50 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-capri/50 rounded-full blur-2xl" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div initial={{
          opacity: 0,
          x: 40
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true,
          margin: "-100px"
        }} transition={{
          duration: 0.8
        }}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-3">
              Una experiencia que
              <span className="block italic text-taupe">transforma tu imagen</span>
            </h2>
            
            <ul className="space-y-4 mb-8">
              {features.map((item, index) => <motion.li key={index} initial={{
              opacity: 0,
              x: 20
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.4,
              delay: index * 0.1
            }} className="flex items-start gap-3">
                  <span className="w-2 h-2 mt-2 rounded-full bg-rose-dark flex-shrink-0" />
                  <div>
                    <span className="text-taupe block">{item}</span>
                  </div>
                </motion.li>)}
            </ul>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-taupe">
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded bg-lemon" />
                Contenido mensual
              </span>
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded bg-capri" />
                Acceso inmediato
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default ProductSection;
