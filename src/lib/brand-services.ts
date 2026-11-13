import { whatsappLink } from './product-catalog';
export const colorPackages = [
  { name: 'Esencial', price: '60 USD', items: ['Análisis de color personal', 'Paleta digital orientativa', 'Guía de combinaciones básicas'] },
  { name: 'Estratégico', price: '135 USD', items: ['Todo lo incluido en Esencial', 'Color aplicado a tu imagen profesional', 'Combinaciones para tus objetivos', 'Guía digital personalizada'] },
  { name: 'Integral', price: '300 USD', items: ['Todo lo incluido en Estratégico', 'Revisión de colores de tu guardarropa', 'Propuesta de looks y accesorios', 'Sesión de seguimiento'] },
] as const;
export const eventTypes = ['Desfiles de moda', 'Pasarelas', 'Ferias', 'Obras de teatro', 'Conciertos', 'Espectáculos públicos'] as const;
export const contactReasons = ['Bolsos para empresas', 'Ropa', 'Asesoría de color', 'Eventos', 'NiCe', 'Otro'] as const;
export function reservationLink(pkg: { name: string; price: string }) { return whatsappLink(`Hola Salamandra, quiero reservar una asesoría de color. Paquete: ${pkg.name} (${pkg.price}). Me gustaría coordinar la modalidad y la disponibilidad.`); }
export type EventRequest = { name: string; phone: string; type: string; date: string; city: string; capacity: string; budget: string; message: string };
export function eventRequestLink(d: EventRequest) { return whatsappLink(`Hola Salamandra, quiero cotizar mi evento.\nNombre: ${d.name}\nTeléfono: ${d.phone}\nTipo de evento: ${d.type}\nFecha: ${d.date}\nCiudad: ${d.city}\nAforo estimado: ${d.capacity}\nPresupuesto aproximado: ${d.budget}\nMensaje: ${d.message}`); }
export function contactRequestLink(d: { name: string; phone: string; reason: string; message: string }) { return whatsappLink(`Hola Salamandra, quiero contactarlas.\nNombre: ${d.name}\nTeléfono: ${d.phone}\nMotivo: ${d.reason}\nMensaje: ${d.message}`); }
