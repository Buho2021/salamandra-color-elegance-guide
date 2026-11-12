import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-background/80">
      <div className="container-narrow mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center gap-8"
        >
          {/* Logo - inverted for dark background */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <div className="absolute top-0 left-0 w-5 h-5 rounded-sm bg-rose/80 rotate-12" />
              <div className="absolute top-1 left-3 w-5 h-5 rounded-sm bg-capri/80 -rotate-6" />
              <div className="absolute top-4 left-1 w-5 h-5 rounded-sm bg-lemon/80 rotate-3" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading text-xl font-semibold tracking-wide text-background">
                Colores que
              </span>
              <span className="font-heading text-sm font-normal tracking-widest text-background/60 uppercase">
                Comunican
              </span>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#" className="hover:text-background transition-colors">
              Contacto
            </a>
            <a href="#" className="hover:text-background transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="hover:text-background transition-colors">
              Términos y Condiciones
            </a>
          </nav>
        </motion.div>

        <div className="border-t border-background/10 mt-8 pt-8 text-center text-sm text-background/50">
          <p>© 2026 Colores que Comunican. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
