import { useEditorialFonts } from "@/hooks/use-editorial-fonts";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { Button } from "./ui/button";
import { currentCapsule, type CapsuleEdition } from "@/lib/capsule-archive";

const MonthlyShowcaseSection = ({ edition = currentCapsule, archived = false }: { edition?: CapsuleEdition; archived?: boolean }) => {
  const reducedMotion = useReducedMotion();
  useEditorialFonts();

  return (
    <section className="monthly-showcase section-padding bg-background" aria-labelledby="monthly-showcase-heading">
      <div className="container-narrow">
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 sm:mb-14">
          <p className="showcase-mono showcase-wine text-xs mb-4">GUÍA DE {edition.month.toLocaleUpperCase("es")}</p>
          <p className="showcase-serif showcase-gold text-lg mb-3">{archived ? "Archivo de vitrinas" : "Vitrina del Mes"}</p>
          <h2 id="monthly-showcase-heading" className="showcase-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight max-w-3xl mx-auto">
            {edition.title}
          </h2>
          <p className="text-taupe leading-relaxed mt-5 max-w-xl mx-auto">Una primera mirada a tu próxima cápsula. Desbloquea la guía completa y haz de cada look una declaración de intención.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-9">
          {edition.pieces.map((piece, index) => (
            <article key={piece.id} className="min-w-0" data-piece={piece.id} data-locked={!piece.free}>
              <div className="showcase-image relative overflow-hidden rounded-md aspect-[4/5] border border-border">
                <img src={edition.images[index]} alt={piece.free ? piece.name : "Vista previa reservada para miembros"} loading="lazy" width={384} height={768} className={`w-full h-full object-contain ${piece.free ? "" : "blur-lg scale-110 select-none"}`} />
                {!piece.free && (
                  <div className="showcase-lock-overlay absolute inset-0 flex flex-col items-center justify-center gap-3 px-2 text-center">
                    <LockKeyhole aria-hidden="true" className="showcase-gold" size={27} strokeWidth={1.5} />
                    <span className="showcase-wine text-xs font-medium">Solo para miembros</span>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-3 mb-2">
                <span className="showcase-mono showcase-wine text-xs">{piece.id}</span>
                {piece.free && <span className="showcase-gold text-[10px] font-medium">Muestra gratis</span>}
              </div>
              <h3 className="showcase-serif text-base sm:text-lg leading-snug text-charcoal">{piece.name}</h3>
              <p className="text-xs text-taupe leading-relaxed mt-2">{piece.description}</p>
            </article>
          ))}
        </div>
        {!archived && <div className="text-center mt-10">
          <Button variant="link" asChild><Link to="/archivo">Explorar el archivo de vitrinas <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>}
      </div>

      <div className="showcase-invitation mt-12 sm:mt-16 py-10 px-6 sm:px-10 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="showcase-mono showcase-on-wine text-xs mb-4">TU CÁPSULA, COMPLETA</p>
          <p className="showcase-serif showcase-on-wine text-xl sm:text-2xl leading-relaxed">Esta guía incluye los looks completos para Diario, Oficina, Citas, Fiesta y Viaje — más la recomendación de accesorio para tu signo zodiacal.</p>
          <Button variant="showcase" size="xl" className="mt-7 max-w-full whitespace-normal h-auto min-h-14 py-4 px-6 sm:px-10" asChild>
            <a href="https://go.hotmart.com/Y107660224H" target="_blank" rel="noopener noreferrer">Quiero mi membresía <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MonthlyShowcaseSection;