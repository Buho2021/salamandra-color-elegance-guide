import { useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BrandHeader from "./BrandHeader";
import BrandFooter from "./BrandFooter";
import { Button } from "@/components/ui/button";

export const ProductLayout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return <div className="bg-cream text-charcoal min-h-screen"><BrandHeader /><main className="pt-20">{children}</main><BrandFooter /></div>;
};
export const ProductHero = ({ title, subtitle, image, alt, cta, href }: { title: string; subtitle: string; image: string; alt: string; cta?: string; href?: string }) => (
  <section className="relative min-h-screen sm:min-h-0 flex items-center overflow-hidden bg-cream">
    <img src={image} alt={alt} width={1536} height={1024} className="absolute inset-0 w-full h-full object-cover" fetchPriority="high" />
    <div className="absolute inset-0 bg-cream/80 sm:bg-cream/70" />
    <div className="relative section-padding w-full"><div className="max-w-7xl mx-auto"><Link to="/moda-consciente" className="inline-flex items-center gap-2 text-sm text-charcoal mb-10"><ArrowLeft className="w-4 h-4" />Salamandra · Moda consciente</Link><h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl italic tracking-normal leading-none max-w-3xl text-balance">{title}</h1><p className="text-base sm:text-lg text-charcoal/80 max-w-xl mt-6 leading-relaxed">{subtitle}</p>{cta && href && <Button variant="hero" size="xl" className="mt-8 px-6 tracking-normal" asChild><a href={href}>{cta}<ArrowRight /></a></Button>}</div></div>
  </section>
);