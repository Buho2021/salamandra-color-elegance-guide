import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brandNavigationFor, type BrandLocale } from "@/lib/salamandra";
import isotipo from "@/assets/brand/isotipo-hoja-cafe.svg";

const copy = {
  es: { home: "Salamandra — Inicio", nav: "Menú principal", mobile: "Menú móvil", open: "Abrir menú", close: "Cerrar menú" },
  en: { home: "Salamandra — Home", nav: "Main menu", mobile: "Mobile menu", open: "Open menu", close: "Close menu" },
} as const;

type Props = { locale?: BrandLocale; subNav?: ReactNode };

/** Publishes the bar heights as CSS variables so pages can offset content (and the quiz frame) below the fixed header. */
function useHeaderHeights(bars: React.RefObject<HTMLDivElement>, sub: React.RefObject<HTMLDivElement>) {
  useLayoutEffect(() => {
    const root = document.documentElement.style;
    const update = () => {
      root.setProperty("--brand-header-height", `${bars.current?.offsetHeight ?? 0}px`);
      root.setProperty("--brand-subnav-height", `${sub.current?.offsetHeight ?? 0}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    if (bars.current) observer.observe(bars.current);
    if (sub.current) observer.observe(sub.current);
    return () => { observer.disconnect(); root.removeProperty("--brand-header-height"); root.removeProperty("--brand-subnav-height"); };
  }, [bars, sub]);
}

const BrandHeader = ({ locale = "es", subNav }: Props) => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const t = copy[locale];
  const navigation = brandNavigationFor(locale);
  const bars = useRef<HTMLDivElement>(null);
  const sub = useRef<HTMLDivElement>(null);
  useHeaderHeights(bars, sub);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-charcoal/10">
      <div ref={bars}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-6">
          <Link to="/" aria-label={t.home} className="flex items-center gap-3 font-heading text-3xl font-medium text-charcoal tracking-normal"><img src={isotipo} alt="" width={23} height={32} className="h-8 w-auto" />Salamandra.</Link>
          <nav aria-label={t.nav} className="hidden lg:flex items-center gap-6">
            {navigation.map(item => <Link key={item.path} to={item.path} aria-current={pathname === item.path ? "page" : undefined} className="text-sm text-charcoal hover:text-rose-dark transition-colors">{item.label}</Link>)}
          </nav>
          <Button variant="ghost" size="icon" className="lg:hidden text-charcoal" aria-label={open ? t.close : t.open} aria-expanded={open} aria-controls="brand-mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </div>
        {subNav && <div ref={sub}>{subNav}</div>}
      </div>
      {open && <nav id="brand-mobile-menu" aria-label={t.mobile} className="lg:hidden bg-cream px-6 pb-6 border-t border-border">
        {navigation.map(item => <Link key={item.path} to={item.path} onClick={() => setOpen(false)} className="block py-3 border-b border-border text-charcoal">{item.label}</Link>)}
      </nav>}
    </header>
  );
};
export default BrandHeader;
