import { motion } from "framer-motion";
import LogoEN from "./LogoEN";
import { Button } from "../ui/button";

const HeaderEN = () => {
  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container-narrow mx-auto px-6 py-4 flex items-center justify-between">
        <LogoEN />
        
        <Button variant="hero" size="sm" className="hidden sm:flex" asChild>
          <a href="https://pay.hotmart.com/T104574792X?checkoutMode=10">Get the Manual</a>
        </Button>
      </div>
    </motion.header>
  );
};

export default HeaderEN;
