import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { QuizButton } from "./MembershipButtons";
import { SLIDE_IN_SESSION_KEY, scrollRatio, shouldShowSlideIn, slideInAllowedOn } from "@/lib/membership";

const readShown = () => { try { return sessionStorage.getItem(SLIDE_IN_SESSION_KEY) === "1"; } catch { return false; } };
const markShown = () => { try { sessionStorage.setItem(SLIDE_IN_SESSION_KEY, "1"); } catch { /* storage unavailable */ } };

/** Discreet free-quiz invitation that slides in once per session after 60% of scroll. */
export default function MembershipSlideIn() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!slideInAllowedOn(pathname)) { setOpen(false); return; }
    if (readShown()) return;
    const onScroll = () => {
      const ratio = scrollRatio(window.scrollY, window.innerHeight, document.documentElement.scrollHeight);
      if (shouldShowSlideIn({ path: pathname, ratio, alreadyShown: readShown() })) { markShown(); setOpen(true); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <AnimatePresence>
      {open && slideInAllowedOn(pathname) && (
        <motion.aside
          aria-label="Quiz gratis de color y estilo"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.4 }}
          className="fixed bottom-4 left-4 right-20 sm:right-auto sm:bottom-6 sm:left-6 z-40 sm:w-80 rounded-lg border border-charcoal/10 bg-cream p-5 elegant-shadow"
        >
          <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar invitación al quiz" className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-taupe hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><X aria-hidden="true" className="h-4 w-4" /></button>
          <p className="text-[11px] text-rose-dark mb-2 pr-8">QUIZ GRATIS · 3 MINUTOS</p>
          <p className="font-heading text-2xl italic tracking-normal text-charcoal leading-tight pr-4">¿Qué colores comunican quién eres?</p>
          <p className="mt-2 text-sm text-taupe leading-relaxed">Descubre tu paleta y recibe ideas de outfits para empezar hoy.</p>
          <QuizButton variant="hero" size="default" className="mt-4 w-full rounded-full tracking-normal" />
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
