export const brandNavigation = [
  { label: "Moda consciente", path: "/moda-consciente" },
  { label: "Asesoría de color", path: "/asesoria-de-color" },
  { label: "Eventos", path: "/eventos" },
  { label: "NiCe", path: "/nice" },
  { label: "Journal", path: "/journal" },
  { label: "Contacto", path: "/contacto" },
] as const;

export type BrandLocale = "es" | "en";

/** English labels for the same brand destinations (the brand pages exist only in Spanish). */
export const brandNavigationEn = [
  { label: "Conscious fashion", path: "/moda-consciente" },
  { label: "Color consulting", path: "/asesoria-de-color" },
  { label: "Events", path: "/eventos" },
  { label: "NiCe", path: "/nice" },
  { label: "Journal", path: "/journal" },
  { label: "Contact", path: "/contacto" },
] as const;

export const brandNavigationFor = (locale: BrandLocale) => (locale === "en" ? brandNavigationEn : brandNavigation);

/** Membership sub-bar destinations; these must match the original membership header buttons. */
export const membershipNav = {
  es: {
    name: "Colores que Comunican",
    home: "/colores-que-comunican",
    quiz: { label: "Quiz gratis", path: "/quiz" },
    checkout: { label: "Quiero mi membresía", url: "https://go.hotmart.com/Y107660224H", newTab: true },
    back: "Volver a Colores que Comunican",
  },
  en: {
    name: "Colores que Comunican",
    home: "/en/colores-que-comunican",
    quiz: { label: "Free quiz", path: "/quiz" },
    checkout: { label: "Get the Manual", url: "https://pay.hotmart.com/T104574792X?checkoutMode=10", newTab: false },
    back: "Back to Colores que Comunican",
  },
} as const;

export const brandContact = {
  whatsapp: "https://wa.me/593987970263",
  phones: ["0987970263", "0998135903"],
  country: "Ecuador",
} as const;

export const corporateBags = { minimumUnits: 100, path: "/moda-consciente/bolsos-empresas" } as const;

export const upcomingPages = [
  ...brandNavigation,
  { label: "Bolsos para empresas", path: corporateBags.path },
] as const;
export const brandSocials = [
  { network: "Instagram", handle: "@salamandra.ecu", url: "https://www.instagram.com/salamandra.ecu/" },
  { network: "TikTok", handle: "@salamandraecu", url: "https://www.tiktok.com/@salamandraecu" },
  // TODO: reemplazar este enlace provisional de búsqueda por la URL exacta de la página de Facebook "Salamandra Ec Eco Sustentable".
  { network: "Facebook", handle: "Salamandra Ec Eco Sustentable", url: "https://www.facebook.com/search/top?q=Salamandra%20Ec%20Eco%20Sustentable" },
] as const;
