import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

import ariesImg from "@/assets/signos/aries.webp";
import tauroImg from "@/assets/signos/tauro.png";
import libraImg from "@/assets/signos/libra.png";
import cancerImg from "@/assets/signos/cancer.webp";
import geminisImg from "@/assets/signos/geminis.webp";
import leoImg from "@/assets/signos/leo.webp";
import virgoImg from "@/assets/signos/virgo.webp";
import escorpioImg from "@/assets/signos/escorpio.webp";
import sagitarioImg from "@/assets/signos/sagitario.webp";
import capricornioImg from "@/assets/signos/capricornio.webp";
import acuarioImg from "@/assets/signos/acuario.webp";
import piscisImg from "@/assets/signos/piscis.webp";

const signs = [
  {
    name: "Aries",
    symbol: "♈",
    color: "Rojo",
    swatch: "var(--sign-aries)",
    image: ariesImg,
    tagline: "Tu fuego se traduce en colores que avanzan primero.",
  },
  {
    name: "Tauro",
    symbol: "♉",
    color: "Verde",
    swatch: "var(--sign-tauro)",
    image: tauroImg,
    tagline: "Tu solidez se viste de tonos de tierra que no se apagan.",
  },
  {
    name: "Géminis",
    symbol: "♊",
    color: "Amarillo",
    swatch: "var(--sign-geminis)",
    image: geminisImg,
    tagline: "Tu versatilidad encuentra su chispa en el color correcto.",
  },
  {
    name: "Cáncer",
    symbol: "♋",
    color: "Blanco roto",
    swatch: "var(--sign-cancer)",
    image: cancerImg,
    tagline: "Tu sensibilidad se abriga en tonos suaves que protegen.",
  },
  {
    name: "Leo",
    symbol: "♌",
    color: "Dorado",
    swatch: "var(--sign-leo)",
    image: leoImg,
    tagline: "Tu brillo natural ya tiene un color que lo confirma.",
  },
  {
    name: "Virgo",
    symbol: "♍",
    color: "Verde oliva",
    swatch: "var(--sign-virgo)",
    image: virgoImg,
    tagline: "Tu orden se refleja en una paleta tan precisa como tú.",
  },
  {
    name: "Libra",
    symbol: "♎",
    color: "Rosa",
    swatch: "var(--sign-libra)",
    image: libraImg,
    tagline: "Tu equilibrio se nota hasta en el color que eliges.",
  },
  {
    name: "Escorpio",
    symbol: "♏",
    color: "Borgoña",
    swatch: "var(--sign-escorpio)",
    image: escorpioImg,
    tagline: "Tu intensidad tiene un tono que la viste sin gritar.",
  },
  {
    name: "Sagitario",
    symbol: "♐",
    color: "Púrpura",
    swatch: "var(--sign-sagitario)",
    image: sagitarioImg,
    tagline: "Tu espíritu libre se mueve mejor en colores con carácter.",
  },
  {
    name: "Capricornio",
    symbol: "♑",
    color: "Gris grafito",
    swatch: "var(--sign-capricornio)",
    image: capricornioImg,
    tagline: "Tu disciplina se traduce en una paleta con peso.",
  },
  {
    name: "Acuario",
    symbol: "♒",
    color: "Azul eléctrico",
    swatch: "var(--sign-acuario)",
    image: acuarioImg,
    tagline: "Tu originalidad necesita un color que la respalde.",
  },
  {
    name: "Piscis",
    symbol: "♓",
    color: "Verde mar",
    swatch: "var(--sign-piscis)",
    image: piscisImg,
    tagline: "Tu mundo interior se refleja en tonos envolventes.",
  },
];

const ZodiacSection = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section className="section-padding bg-background" aria-labelledby="zodiac-heading">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 id="zodiac-heading" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-4">
            Tu signo también tiene su color
          </h2>
          <p className="text-lg text-taupe leading-relaxed max-w-3xl mx-auto">
            Cada mes, tu guía conecta el color que te rige con la prenda y el accesorio que más te favorecen — y hasta con tu compatibilidad de pareja.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {signs.map((sign, index) => (
            <motion.article
              key={sign.name}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              className="bg-card border border-border rounded-lg overflow-hidden flex flex-col hover-lift"
            >
              {sign.image ? (
                <img
                  src={sign.image}
                  alt={`Signo ${sign.name}`}
                  className="w-full aspect-[4/5] object-cover"
                  loading="lazy"
                />
              ) : (
                <div
                  className="w-full aspect-[4/5] flex items-center justify-center"
                  style={{ backgroundColor: `color-mix(in srgb, ${sign.swatch} 13.333%, transparent)` }}
                  aria-hidden="true"
                >
                  <span className="font-heading text-5xl" style={{ color: sign.swatch }}>
                    {sign.symbol}
                  </span>
                </div>
              )}
              <div className="p-4 sm:p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-heading text-xl sm:text-2xl font-medium text-charcoal flex items-center gap-2">
                    <span aria-hidden="true" className="text-lg">{sign.symbol}</span>
                    {sign.name}
                  </h3>
                  <span className="flex items-center gap-1.5 text-xs text-taupe shrink-0">
                    <span
                      aria-hidden="true"
                      className="w-3 h-3 rounded-full border border-charcoal/15"
                      style={{ backgroundColor: sign.swatch }}
                    />
                    {sign.color}
                  </span>
                </div>
                <p className="text-sm text-taupe leading-relaxed">{sign.tagline}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-taupe leading-relaxed max-w-2xl mx-auto mb-6">
            Cada signo también tiene su pareja de compatibilidad y el accesorio ideal para esa cita — descúbrelo en tu guía completa.
          </p>
          <Button variant="hero" size="xl" className="max-w-full px-6 sm:px-10 whitespace-normal h-auto min-h-14 py-4" asChild>
            <Link to="/quiz">Descubre tu signo completo</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ZodiacSection;
