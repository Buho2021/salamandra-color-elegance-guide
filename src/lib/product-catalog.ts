import { brandContact, corporateBags } from "./salamandra";
import type { GalleryGroup } from "./galleries";
export type BagModel = { model: string; size: string; use: string };
export type BagMaterial = { id: string; name: string; gallery: GalleryGroup; description: string; sizes: string; models: BagModel[] };
const custom = (models: string[], use: (model: string) => string): BagModel[] => models.map(model => ({ model, size: "Personalizable", use: use(model) }));
export const materials: BagMaterial[] = [
  { id: "cambrella", name: "Cambrella", gallery: "bolso-cambrella", description: "Tela no tejida de polipropileno biodegradable que se descompone de forma natural con la exposición prolongada al sol. Resistente hasta 50 libras y de bajo costo. Cambrella de 75 g en gran variedad de colores.", sizes: "35×40 cm · con fuelle 35×40×15 cm · tiras de 60×3 cm · morral y bolso para auto a medida", models: [
    { model: "Troquelado", size: "35×40 cm", use: "Promociones" },
    { model: "Con tiras", size: "35×40 cm · tiras 60×3 cm", use: "Promociones y uso diario" },
    { model: "Con cordón para cerrar", size: "35×40 cm", use: "Regalos" },
    { model: "Mochila sport", size: "35×40 cm", use: "Actividades deportivas" },
    { model: "Cartera plegable", size: "35×40 cm", use: "Uso diario" },
    { model: "Con fuelle para compras", size: "35×40×15 cm", use: "Compras" },
    { model: "Morral con cierre o velcro", size: "Personalizable", use: "Uso diario" },
    { model: "Bolso para auto con elástico y velcro", size: "Personalizable", use: "Auto" },
  ] },
  { id: "lona", name: "Lona", gallery: "bolso-lona", description: "Algodón 100% orgánico y de fabricación ética, para bolsos y mochilas de uso diario.", sizes: "Tamaño personalizable", models: custom(["Bolso estándar", "Bolso de compras", "Bolso con tapa", "Mochila"], model => model === "Bolso de compras" ? "Compras" : "Uso diario") },
  { id: "lienzo", name: "Lienzo", gallery: "bolso-lienzo", description: "Algodón 100% orgánico y de fabricación ética. Liviano (110 g/m²), suave y de textura natural, ideal para regalos promocionales.", sizes: "Tamaño personalizable", models: custom(["Bolso promocional"], () => "Regalos promocionales") },
  { id: "yute", name: "Yute", gallery: "bolso-yute", description: "Fibra natural para bolsos, saquitos y recuerdos de boda.", sizes: "Tamaño personalizable", models: custom(["Bolso estándar", "Bolso de compras", "Saquito con sesgo", "Saquito con cordón", "Saquito de arroz para novias", "Bolsito de recuerdo de boda"], model => model.includes("Saquito") || model.includes("boda") ? "Bodas y recuerdos" : "Uso diario y compras") },
];
export const bagModels = materials.flatMap(material => material.models.map(item => ({ material: material.name, ...item })));
export const sizes = ["S", "M", "L", "XL", "2XL"] as const;
export const hoodies = [
  { id: "mecha-1", name: "Mecha 1", price: 50, description: "Hoodie oversize negro con mecha fluorescente." },
  { id: "mecha-2", name: "Mecha 2", price: 50, description: "Upcycling · Streetwear" },
  { id: "colosal-titan", name: "Colosal Titan", price: 50, description: "Upcycling · Streetwear" },
  { id: "toxic-shield", name: "Toxic Shield", price: 60, description: "Upcycling · Streetwear" },
] as const;
export function whatsappLink(message: string) { return `${brandContact.whatsapp}?text=${encodeURIComponent(message)}`; }
export const salamandraJacket = { name: "Chaqueta Salamandra Clothes", price: "Por confirmar" } as const;
export const keychainLines = [
  { id: "deportivos", name: "Deportivos", group: "llavero-futbol", text: "Para hinchas del fútbol ecuatoriano: IDV, Emelec, Liga, Aucas y Barcelona, también en caja de regalo." },
  { id: "rockeros", name: "Rockeros", group: "llavero-rock", text: "Llaveros de tela sublimada con tus bandas favoritas, con sticker a juego y caja kraft lista para regalar." },
] as const;
export function keychainLink(line: string) { return whatsappLink(`Hola Salamandra, quiero pedir llaveros ${line.toLowerCase()}.`); }
export function jacketLink() { return whatsappLink(`Hola Salamandra, quiero pedir la ${salamandraJacket.name}. Quisiera confirmar el precio y la disponibilidad.`); }
export type BagQuote = { name: string; company: string; phone: string; material: string; model: string; quantity: number; colors: number; message: string };
export function quoteLink(data: BagQuote) {
  if (!Number.isInteger(data.quantity) || data.quantity < corporateBags.minimumUnits) throw new Error("El pedido mínimo es de 100 unidades.");
  if (!Number.isInteger(data.colors) || data.colors < 1) throw new Error("Selecciona al menos 1 color de impresión.");
  return whatsappLink(`Hola Salamandra, quiero cotizar mis bolsos.\nNombre: ${data.name}\nEmpresa: ${data.company}\nTeléfono: ${data.phone}\nMaterial: ${data.material}\nModelo: ${data.model}\nCantidad: ${data.quantity}\nColores de impresión: ${data.colors}\nMensaje: ${data.message}`);
}
export function hoodieLink(name: string, size: string) {
  if (!hoodies.some(h => h.name === name) || !sizes.some(s => s === size)) throw new Error("Modelo o talla no disponible.");
  return whatsappLink(`Hola Salamandra, quiero pedir el hoodie ${name}, talla ${size}.`);
}
export const upcyclingServices = [
  { id: "parches", name: "Parches y bordados", text: "Parches y bordados que le dan carácter y una historia nueva a tu prenda." },
  { id: "serigrafia", name: "Personalización con serigrafía", text: "Estampamos a mano tu diseño o el nuestro sobre la prenda." },
  { id: "retazos", name: "Reconstrucción con retazos", text: "Combinamos retazos de tela para reparar y crear una pieza única." },
  { id: "rediseno", name: "Rediseño de prendas que ya tienes", text: "Transformamos el corte y el estilo de esa prenda que ya no usas." },
] as const;
export function upcyclingQuoteLink(serviceId: string) {
  const service = upcyclingServices.find(s => s.id === serviceId);
  if (!service) throw new Error("Servicio de upcycling no disponible.");
  return whatsappLink(`Hola Salamandra, quiero cotizar un servicio de upcycling: ${service.name}.`);
}
export function niceAppointmentLink() { return whatsappLink("Hola Salamandra, quiero agendar una cita de Alta Costura con NiCe."); }
export const niceDesignLines = ["Alta Costura", "Alta Costura Infantil", "DRAGs"] as const;
export type NiceDesignLine = typeof niceDesignLines[number];
/** Botón "Agenda tu diseño a medida" de las galerías de NiCe. */
export function niceDesignLink(line: NiceDesignLine) { return whatsappLink(`Hola Salamandra, quiero agendar un diseño a medida de ${line} con NiCe.`); }
