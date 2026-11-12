import { brandContact, corporateBags } from "./salamandra";
export const materials = [
  { name: "Cambrella", description: "Tela no tejida de polipropileno biodegradable que se descompone de forma natural con la exposición prolongada al sol. Resistente hasta 50 libras y de bajo costo. Cambrella de 75 g en gran variedad de colores." },
  { name: "Lona y lienzo", description: "Algodón 100% orgánico, fabricación ética. El lienzo es liviano (110 g/m²), suave y de textura natural, ideal para regalos promocionales." },
  { name: "Yute", description: "Fibra natural para bolsos, saquitos y recuerdos de boda." },
] as const;
export const bagModels = [
  { material: "Cambrella", model: "Troquelado", size: "35×40 cm", use: "Promociones" },
  { material: "Cambrella", model: "Con tiras", size: "35×40 cm · tiras 60×3 cm", use: "Promociones y uso diario" },
  { material: "Cambrella", model: "Con cordón para cerrar", size: "35×40 cm", use: "Regalos" },
  { material: "Cambrella", model: "Mochila sport", size: "35×40 cm", use: "Actividades deportivas" },
  { material: "Cambrella", model: "Cartera plegable", size: "35×40 cm", use: "Uso diario" },
  { material: "Cambrella", model: "Con fuelle para compras", size: "35×40×15 cm", use: "Compras" },
  { material: "Cambrella", model: "Morral con cierre o velcro", size: "Personalizable", use: "Uso diario" },
  { material: "Cambrella", model: "Bolso para auto con elástico y velcro", size: "Personalizable", use: "Auto" },
  ...["Bolso estándar", "Bolso de compras", "Bolso con tapa", "Mochila"].map(model => ({ material: "Lona", model, size: "Personalizable", use: model === "Bolso de compras" ? "Compras" : "Uso diario" })),
  { material: "Lienzo", model: "Bolso promocional", size: "Personalizable", use: "Regalos promocionales" },
  ...["Bolso estándar", "Bolso de compras", "Saquito con sesgo", "Saquito con cordón", "Saquito de arroz para novias", "Bolsito de recuerdo de boda"].map(model => ({ material: "Yute", model, size: "Personalizable", use: model.includes("Saquito") || model.includes("boda") ? "Bodas y recuerdos" : "Uso diario y compras" })),
];
export const sizes = ["S", "M", "L", "XL", "2XL"] as const;
export const hoodies = [
  { id: "mecha-1", name: "Mecha 1", price: 50, description: "Hoodie oversize negro con mecha fluorescente." },
  { id: "mecha-2", name: "Mecha 2", price: 50, description: "Upcycling · Streetwear" },
  { id: "colosal-titan", name: "Colosal Titan", price: 50, description: "Upcycling · Streetwear" },
  { id: "toxic-shield", name: "Toxic Shield", price: 60, description: "Upcycling · Streetwear" },
] as const;
export function whatsappLink(message: string) { return `${brandContact.whatsapp}?text=${encodeURIComponent(message)}`; }
export const salamandraJacket = { name: "Chaqueta Salamandra Clothes", price: "Por confirmar" } as const;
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