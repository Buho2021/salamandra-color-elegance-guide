import { brandSocials } from './salamandra';
export const siteUrl = 'https://www.salamandra.ec';
export const pageMetadata: Record<string, { title: string; description: string; image?: string; article?: boolean }> = {
 '/': { title: 'Inicio', description: 'Colores que Comunican: tu guía mensual de colores y outfits desde $9.99. Y moda consciente hecha en Ecuador: bolsos ecológicos, upcycling, NiCe y eventos.', image: 'inicio' },
 '/moda-consciente': { title: 'Moda consciente', description: 'Descubre bolsos ecológicos personalizados, llaveros y ropa upcycling de Salamandra. Diseño y confección artesanal en Ecuador.', image: 'proceso' },
 '/moda-consciente/bolsos-empresas': { title: 'Bolsos ecológicos para empresas', description: 'Cotiza bolsos personalizados para tu marca desde 100 unidades. Cambrella, lona, lienzo y yute, confeccionados e impresos a mano en Ecuador.', image: 'moda' },
 '/moda-consciente/accesorios': { title: 'Llaveros ecológicos', description: 'Llaveros ecológicos deportivos y rockeros con personalidad. Descubre las líneas de accesorios Salamandra y pide por WhatsApp.', image: 'proceso' },
 '/moda-consciente/salamandra-clothes': { title: 'Salamandra Clothes', description: 'Hoodies upcycling y streetwear: Mecha 1, Mecha 2, Colosal Titan y Toxic Shield. Consulta tallas y realiza tu pedido por WhatsApp.', image: 'ropa' },
 '/nice': { title: 'NiCe, diseños de Nicole Cevallos', description: 'Conoce NiCe: diseños exclusivos de Nicole Cevallos en lencería, propuestas DRAGs y alta costura con vestidos de gala a medida.', image: 'nice' },
 '/asesoria-de-color': { title: 'Asesoría de color', description: 'Explora los colores que comunican quién eres con Nicole Cevallos. Asesoría online y presencial en Ecuador, paquetes y reservas por WhatsApp.', image: 'color' },
 '/eventos': { title: 'Salamandra Eventos', description: 'Producción de desfiles, pasarelas, ferias, teatro y conciertos en Ecuador. Concepto, escenografía, técnica y comunicación para tu evento.', image: 'eventos' },
 '/journal': { title: 'Journal', description: 'Artículos de muestra sobre bolsos ecológicos, paletas de color y upcycling. Ideas para una moda más consciente y duradera.', image: 'inicio' },
 '/contacto': { title: 'Contacto', description: 'Contacta con Salamandra en Ecuador para bolsos, ropa, asesoría de color, eventos y NiCe. Teléfonos 0987970263 y 0998135903.' },
 '/colores-que-comunican': { title: 'Colores que Comunican', description: 'Descubre la membresía Colores que Comunican: color, estilo y elegancia para expresar tu identidad en tu vida personal y profesional.', image: 'membresia' },
 '/en/colores-que-comunican': { title: 'Colores que Comunican, versión en inglés', description: 'Explora la versión en inglés de la membresía Colores que Comunican y descubre propuestas de color y estilo para tu imagen.', image: 'membresia' },
 '/quiz': { title: 'Quiz de color y estilo', description: 'Haz el quiz gratuito de Colores que Comunican y explora tu paleta y recomendaciones de estilo.', image: 'quiz' },
 '/archivo': { title: 'Archivo de vitrinas', description: 'Explora las cápsulas disponibles de Colores que Comunican y consulta las piezas de cada vitrina mensual.', image: 'archivo' },
 '/archivo/octubre': { title: 'Vitrina de octubre: Autoridad', description: 'Consulta la cápsula Autoridad de octubre: diez piezas de estilo, dos muestras gratuitas y propuestas de Colores que Comunican.', image: 'archivo' },
 '/journal/bolsos-ecologicos-para-tu-marca': { title: 'Por qué elegir bolsos ecológicos para tu marca', description: 'Borrador: utilidad, materiales y personalización de bolsos reutilizables para comunicar el propósito de tu empresa.', image: 'moda', article: true },
 '/journal/descubrir-tu-paleta-de-colores': { title: 'Cómo descubrir tu paleta de colores', description: 'Borrador: explora cómo la luz, tus características y tus objetivos ayudan a elegir una paleta de color personal.', image: 'color', article: true },
 '/journal/upcycling-moda-que-dura-mas': { title: 'Upcycling: moda que dura más', description: 'Borrador: transformar, reparar y volver a usar prendas para dar una nueva historia a tu guardarropa.', image: 'ropa', article: true },
};
export function normalizedPath(path: string) { return path.replace(/\/+$/, '') || '/'; }
/** Redirect target that keeps the visitor's query string (such as the Google Ads gclid) and hash. */
export function redirectKeepingQuery(to: string, search: string, hash = '') { return `${to}${search}${hash}`; }
/** Membership pages: the landing in both languages, the quiz, the capsule archive and all their sub-routes. */
export function isMembershipPath(path: string) { return /^\/(?:(?:en\/)?colores-que-comunican|quiz|archivo)(?:\/|$)/.test(normalizedPath(path)); }
export function showFloatingWhatsapp(path: string) { return !isMembershipPath(path); }
export const localBusiness = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'Salamandra', url: siteUrl, telephone: ['0987970263', '0998135903'], address: { '@type': 'PostalAddress', addressCountry: 'EC' }, areaServed: { '@type': 'Country', name: 'Ecuador' }, sameAs: brandSocials.map(s => s.url) };
