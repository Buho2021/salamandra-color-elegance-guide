import { motion } from "framer-motion";

const Logo = () => {
  return (
    <motion.div 
      className="flex items-center gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Logo Icon - Color Palette Abstract */}
      <div className="relative w-10 h-10">
        <div className="absolute top-0 left-0 w-5 h-5 rounded-sm bg-rose rotate-12" />
        <div className="absolute top-1 left-3 w-5 h-5 rounded-sm bg-capri -rotate-6" />
        <div className="absolute top-4 left-1 w-5 h-5 rounded-sm bg-lemon rotate-3" />
      </div>
      
      {/* Logo Text */}
      <div className="flex flex-col leading-none">
        <span className="font-heading text-xl font-semibold tracking-wide text-charcoal">
          Colores que
        </span>
        <span className="font-heading text-sm font-normal tracking-widest text-taupe uppercase">
          Comunican
        </span>
      </div>
    </motion.div>
  );
};

export default Logo;
