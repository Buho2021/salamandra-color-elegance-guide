import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brandNavigation } from "@/lib/salamandra";
import isotipo from "@/assets/brand/isotipo-hoja-cafe.svg";

const BrandHeader = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-6">
        <Link to="/" aria-label="Salamandra — Inicio" className="flex items-center gap-3 font-heading text-3xl font-semibold text-charcoal tracking-normal"><img src={isotipo} alt="" width={28} height={40} className="h-9 w-auto" />Salamandra<span className="text-rose-dark">.</span></Link>
        <nav aria-label="Menú principal" className="hidden lg:flex items-center gap-6">
          {brandNavigation.map(item => <Link key={item.path} to={item.path} aria-current={pathname === item.path ? "page" : undefined} className="text-sm text-charcoal hover:text-rose-dark transition-colors">{item.label}</Link>)}
        </nav>
        <Button variant="ghost" size="icon" className="lg:hidden text-charcoal" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="brand-mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav id="brand-mobile-menu" aria-label="Menú móvil" className="lg:hidden bg-cream px-6 pb-6 border-t border-border">
        {brandNavigation.map(item => <Link key={item.path} to={item.path} onClick={() => setOpen(false)} className="block py-3 border-b border-border text-charcoal">{item.label}</Link>)}
      </nav>}
    </header>
  );
};
export default BrandHeader;