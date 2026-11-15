import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { membership, membershipCopy } from "@/lib/membership";
import { MembershipCheckoutButton, QuizButton } from "./MembershipButtons";

/** Home hero: the Colores que Comunican membership is the main product of the site. */
const MembershipHero = () => {
  const t = membershipCopy.es;
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-lemon/60 via-cream to-rose/30" aria-labelledby="membership-hero-title">
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-16 lg:pt-32 lg:pb-24 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-charcoal mb-6"><span className="w-2 h-2 rounded-full bg-rose-dark" />Membresía {membership.name} · Nuevo cada mes</p>
          <h1 id="membership-hero-title" className="font-heading text-5xl sm:text-6xl lg:text-7xl font-medium leading-none tracking-normal text-charcoal text-balance">Colores que comunican <em className="font-normal text-taupe">quién eres</em></h1>
          <p className="mt-6 text-base sm:text-lg text-charcoal/80 leading-relaxed max-w-lg">Recibe cada mes tu guía de colores y una cápsula de outfits claros y fáciles de aplicar, para vestir con confianza, intención y elegancia sin pensarlo cada mañana.</p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <MembershipCheckoutButton />
            <QuizButton />
          </div>
          <p className="mt-5 text-sm text-charcoal"><span className="font-heading text-2xl font-medium">{membership.price}</span><span className="text-taupe">/mes</span> <span className="text-taupe">· {t.priceLine}</span></p>
        </div>
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <img src={heroImage} alt="Mujer con blazer azul marino, bufanda camel y cinturón café: un outfit con intención de color" width={784} height={1168} fetchPriority="high" className="w-full aspect-[4/5] object-cover object-top rounded-lg elegant-shadow" />
          <div className="absolute -bottom-5 left-4 sm:-left-6 rounded-lg bg-cream/95 border border-charcoal/10 px-5 py-4 elegant-shadow">
            <p className="text-[11px] text-taupe">GUÍA DEL MES</p>
            <p className="font-heading text-xl italic tracking-normal text-charcoal">Paleta + cápsula de outfits</p>
          </div>
        </div>
      </div>
      <a href="#que-recibes" aria-label="Ver qué recibes cada mes" className="absolute bottom-5 left-6 md:left-12 text-charcoal hidden sm:block"><ArrowDown className="w-5 h-5 motion-safe:animate-bounce" /></a>
    </section>
  );
};
export default MembershipHero;
