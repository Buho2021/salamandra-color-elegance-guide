import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { Button } from "./ui/button";

const Header = () => {
  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container-narrow mx-auto px-6 py-4 flex items-center justify-between">
        <Logo />
        
        <div className="flex items-center gap-3">
          <Button variant="heroOutline" size="sm" className="hidden sm:flex" asChild>
            <Link to="/quiz">
              Quiz gratis
            </Link>
          </Button>
          <Button variant="hero" size="sm" className="hidden sm:flex" asChild>
            <a href="https://go.hotmart.com/Y107660224H" target="_blank" rel="noopener noreferrer">
              Quiero mi membresía
            </a>
          </Button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
