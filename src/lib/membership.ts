import { membershipNav, type BrandLocale } from "./salamandra";
import { isMembershipPath } from "./seo";
import { permitsOrdinaryAds, updateGoogleAdConsent } from "./ad-consent";
import { readChoice } from "./consent";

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

/** Membership checkout links fire InitiateCheckout. Lead fires when the quiz shows its result, not on links to it. */
export function pixelEventForHref(href: string, origin: string): PixelEvent | null {
  let url: URL;
  try { url = new URL(href, origin); } catch { return null; }
  const checkout = new URL(membership.checkoutUrl);
  if (url.host === checkout.host && url.pathname.replace(/\/+$/, "") === checkout.pathname.replace(/\/+$/, "")) return "InitiateCheckout";
  return null;
}

/** Events reported once per finished quiz (the moment the result is shown). */
export const quizCompletionEvents = { pixel: "Lead", googleAds: "quizCompleted" } as const satisfies { pixel: PixelEvent; googleAds: GoogleAdsConversion };

type Fbq = (command: "track", event: PixelEvent) => void;
export function trackPixel(event: PixelEvent) {
  const fbq = (globalThis as { fbq?: Fbq }).fbq;
  if (typeof fbq === "function") fbq("track", event);
}

/** Google Ads tag and the two conversions defined in the Google Ads account. */
export const googleAds = {
  trackingId: "AW-667097083",
  conversions: {
    quizCompleted: { send_to: "AW-667097083/MTScCMGSrrodEPuvjL4C", value: 1.0, currency: "USD" },
    membershipClick: { send_to: "AW-667097083/USlGCMSSrrodEPuvjL4C", value: 9.99, currency: "USD" },
  },
} as const;
export type GoogleAdsConversion = keyof typeof googleAds.conversions;

/** Same-tab checkout links wait at most this long for Google Ads before navigating. */
export const CHECKOUT_REDIRECT_TIMEOUT_MS = 800;

/** The links that fire InitiateCheckout (membership checkout) also report the "Clic membresía" conversion. */
export function googleAdsConversionForHref(href: string, origin: string): GoogleAdsConversion | null {
  return pixelEventForHref(href, origin) === "InitiateCheckout" ? "membershipClick" : null;
}

/** Landing URL captured at startup, so the ad click id (gclid) survives redirects before the tag loads. */
const landingUrl = typeof window !== "undefined" ? window.location.href : undefined;
let googleAdsReady = false;

function globalPrivacyControl() {
  return typeof navigator !== "undefined" && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

/** Loads gtag.js once in the document head when advertising measurement is permitted for this visitor. */
export async function loadGoogleAds(): Promise<boolean> {
  if (googleAdsReady) return readChoice("advertising") !== "denied";
  if (typeof window === "undefined" || typeof document === "undefined" || globalPrivacyControl()) return false;
  if (!(await permitsOrdinaryAds())) return false;
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function () {
      // eslint-disable-next-line prefer-rest-params -- gtag.js needs the Arguments object
      window.dataLayer.push(arguments);
    };
  updateGoogleAdConsent("granted");
  if (!document.querySelector("script[data-google-ads]")) {
    window.gtag("set", "developer_id.dZjgwMW", true);
    window.gtag("js", new Date());
    window.gtag("config", googleAds.trackingId, { page_location: landingUrl ?? window.location.href });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleAds.trackingId)}`;
    script.dataset.googleAds = "";
    document.head.appendChild(script);
  }
  googleAdsReady = true;
  return true;
}

/** Reports a Google Ads conversion; `onDone` runs once when Google confirms or tracking is not permitted. */
export function trackGoogleAdsConversion(kind: GoogleAdsConversion, onDone?: () => void) {
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    onDone?.();
  };
  void loadGoogleAds().then((loaded) => {
    if (!loaded || !window.gtag) return finish();
    window.gtag("event", "conversion", { ...googleAds.conversions[kind], event_callback: finish });
  });
}

/** Same-tab checkout: report the conversion, then navigate on Google's callback or after a short timeout. */
export function openAfterConversion(href: string, kind: GoogleAdsConversion) {
  let navigated = false;
  const go = () => {
    if (navigated) return;
    navigated = true;
    window.location.assign(href);
  };
  window.setTimeout(go, CHECKOUT_REDIRECT_TIMEOUT_MS);
  trackGoogleAdsConversion(kind, go);
}

/** Messages the quiz frame sends: a finished quiz (with its completion id) or its membership checkout button. */
export type QuizMessage = { type: "quiz-completed"; id: string } | { type: "membership-checkout" };
export function parseQuizMessage(data: unknown): QuizMessage | null {
  if (!data || typeof data !== "object") return null;
  const msg = data as { source?: unknown; type?: unknown; id?: unknown };
  if (msg.source !== "salamandra-quiz") return null;
  if (msg.type === "quiz-completed" && typeof msg.id === "string" && msg.id) return { type: "quiz-completed", id: msg.id };
  if (msg.type === "membership-checkout") return { type: "membership-checkout" };
  return null;
}

/** "Quiz completado" counts once per finished quiz: repeated messages for the same completion are ignored. */
export function claimQuizCompletion(id: string, reported: Set<string>) {
  if (reported.has(id)) return false;
  reported.add(id);
  return true;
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
