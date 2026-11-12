import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Salamandra = () => (
  <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center section-padding text-center">
    <div className="container-narrow w-full">
      <div role="img" aria-label="Salamandra" className="font-heading text-4xl sm:text-5xl font-semibold text-charcoal mb-12">
        Salamandra
      </div>
      <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-balance max-w-3xl mx-auto mb-10">
        Salamandra: moda consciente que respeta nuestro planeta
      </h1>
      <Button variant="hero" size="xl" className="max-w-full whitespace-normal h-auto min-h-14 px-6 py-4" asChild>
        <Link to="/colores-que-comunican">Colores que Comunican <ArrowRight aria-hidden="true" /></Link>
      </Button>
    </div>
  </main>
);

export default Salamandra;