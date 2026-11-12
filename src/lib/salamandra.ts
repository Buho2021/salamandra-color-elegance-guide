export const brandNavigation = [
  { label: "Moda consciente", path: "/moda-consciente" },
  { label: "Asesoría de color", path: "/asesoria-de-color" },
  { label: "Eventos", path: "/eventos" },
  { label: "NiCe", path: "/nice" },
  { label: "Journal", path: "/journal" },
  { label: "Contacto", path: "/contacto" },
] as const;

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