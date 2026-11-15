import { membershipNav, type BrandLocale } from "./salamandra";
import { isMembershipPath, normalizedPath } from "./seo";

/** Main product of the site. Every membership button reuses the existing Spanish Hotmart checkout. */
export const membership = {
  name: membershipNav.es.name,
  price: "$9.99",
  checkoutUrl: membershipNav.es.checkout.url,
  quizPath: membershipNav.es.quiz.path,
  landingPath: membershipNav.es.home,
} as const;

export const membershipCopy = {
  es: {
    navLabel: "Membresía",
    menuLabel: `Membresía · ${membership.price}/mes`,
    checkout: "Quiero mi membresía",
    quiz: "Haz el quiz gratis",
    priceLine: `desde ${membership.price}/mes · cancela cuando quieras`,
    announcement: `Nuevo cada mes: tu guía de colores y outfits por ${membership.price}`,
    announcementCta: "Únete",
    announcementClose: "Cerrar aviso",
  },
  en: {
    navLabel: "Membership",
    menuLabel: `Membership · ${membership.price}/month`,
    checkout: "Join the membership",
    quiz: "Take the free quiz",
    priceLine: `from ${membership.price}/month · cancel anytime`,
    announcement: `New every month: your color and outfit guide for ${membership.price}`,
    announcementCta: "Join",
    announcementClose: "Close notice",
  },
} as const satisfies Record<BrandLocale, Record<string, string>>;

export const membershipBenefits = [
  { title: "Guía mensual de colores", text: "La paleta del mes y cómo combinarla según lo que quieres comunicar." },
  { title: "Cápsula de outfits", text: "Piezas y looks listos para el día a día, la oficina, una cita, una fiesta o un viaje." },
  { title: "Tendencias de temporada", text: "Lo que llega cada temporada, filtrado para que lo uses con intención y sin excesos." },
  { title: "Comunidad", text: "Un espacio para compartir tu estilo e inspirarte con otras mujeres." },
] as const;

export type MembershipPromoKey = "asesoria" | "moda-consciente" | "nice" | "eventos" | "journal";

/** Contextual banner copy for each brand page. */
export const membershipPromos: Record<MembershipPromoKey, { eyebrow: string; title: string; text: string }> = {
  asesoria: { eyebrow: "EMPIEZA POR AQUÍ", title: "¿Aún no estás lista para una asesoría personalizada?", text: `Empieza con la membresía por ${membership.price}/mes: cada mes recibes tu guía de colores y una cápsula de outfits para vestir con intención.` },
  "moda-consciente": { eyebrow: "MODA CONSCIENTE CON COLOR", title: "Combina lo que ya tienes, con intención", text: `La moda más sostenible es la que usas mucho. Con la membresía aprendes cada mes a combinar tus prendas con color por ${membership.price}/mes.` },
  nice: { eyebrow: "DE LA PASARELA A TU DÍA A DÍA", title: "Aprende a combinar colores como en la pasarela", text: `Lleva la inspiración de la alta costura a tu guardarropa: cada mes, tu guía de colores y una cápsula de outfits por ${membership.price}/mes.` },
  eventos: { eyebrow: "PARA CADA OCASIÓN", title: "Llega a cada evento sabiendo qué colores llevar", text: `La membresía te envía cada mes tu guía de colores y outfits para brillar en cada ocasión, por ${membership.price}/mes.` },
  journal: { eyebrow: "SIGUE APRENDIENDO", title: "¿Te gustó este artículo? Hay más cada mes", text: `Con la membresía recibes cada mes tu guía de colores y una cápsula de outfits fáciles de aplicar, por ${membership.price}/mes.` },
};

export const footerPromo = {
  es: { eyebrow: membership.name.toUpperCase(), title: "Tu guía de colores y outfits, nueva cada mes" },
  en: { eyebrow: membership.name.toUpperCase(), title: "Your color and outfit guide, new every month" },
} as const;

export type PixelEvent = "InitiateCheckout" | "Lead";

/** Membership checkout links fire InitiateCheckout; links to the free quiz fire Lead. */
export function pixelEventForHref(href: string, origin: string): PixelEvent | null {
  let url: URL;
  try { url = new URL(href, origin); } catch { return null; }
  const checkout = new URL(membership.checkoutUrl);
  if (url.host === checkout.host && url.pathname.replace(/\/+$/, "") === checkout.pathname.replace(/\/+$/, "")) return "InitiateCheckout";
  if (url.origin === new URL(origin).origin && normalizedPath(url.pathname) === membership.quizPath) return "Lead";
  return null;
}

type Fbq = (command: "track", event: PixelEvent) => void;
export function trackPixel(event: PixelEvent) {
  const fbq = (globalThis as { fbq?: Fbq }).fbq;
  if (typeof fbq === "function") fbq("track", event);
}

export const SLIDE_IN_SCROLL_RATIO = 0.6;
export const SLIDE_IN_SESSION_KEY = "salamandra-quiz-slide-in-shown";
export const ANNOUNCEMENT_SESSION_KEY = "salamandra-membership-announcement-closed";

/** The quiz slide-in never appears on the membership landing (ES/EN), the quiz or the capsule archive. */
export function slideInAllowedOn(path: string) { return !isMembershipPath(path); }

/** Fraction of the scrollable page already scrolled (0 when the page does not scroll). */
export function scrollRatio(scrollY: number, viewportHeight: number, documentHeight: number) {
  const scrollable = documentHeight - viewportHeight;
  return scrollable <= 0 ? 0 : Math.min(1, Math.max(0, scrollY / scrollable));
}

export function shouldShowSlideIn({ path, ratio, alreadyShown }: { path: string; ratio: number; alreadyShown: boolean }) {
  return !alreadyShown && slideInAllowedOn(path) && ratio >= SLIDE_IN_SCROLL_RATIO;
}
