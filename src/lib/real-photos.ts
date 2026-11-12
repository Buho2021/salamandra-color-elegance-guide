import printing from "@/assets/real/taller-serigrafia-1.webp.asset.json";
import process from "@/assets/real/taller-serigrafia-2.webp.asset.json";
import inks from "@/assets/real/taller-tintas.webp.asset.json";
import upcycling from "@/assets/real/taller-upcycling-2.webp.asset.json";
import drag from "@/assets/real/nice-drags.webp.asset.json";
import canvas from "@/assets/real/mochila-lona-estampada.webp.asset.json";
import jute from "@/assets/real/mochila-yute.webp.asset.json";
import linen from "@/assets/real/mochila-lienzo.webp.asset.json";
import jutePouch from "@/assets/real/saquito-yute.webp.asset.json";
import linenPouch from "@/assets/real/saquito-lienzo.webp.asset.json";
import printingShare from "@/assets/real/taller-serigrafia-1-share.jpg.asset.json";
import processShare from "@/assets/real/taller-serigrafia-2-share.jpg.asset.json";
import dragShare from "@/assets/real/nice-drags-share.jpg.asset.json";
export const realSharePhotos: Record<string, string> = { "/": printingShare.url, "/moda-consciente": processShare.url, "/moda-consciente/accesorios": processShare.url, "/nice": dragShare.url };
export const realPhotos = {
 printing: { src: printing.url, alt: "Serigrafía artesanal de prendas en el taller de Salamandra", width: 1400, height: 1400 },
 process: { src: process.url, alt: "Impresión manual con una máquina de serigrafía en el taller de Salamandra", width: 1400, height: 933 },
 inks: { src: inks.url, alt: "Preparación de tintas de colores para serigrafía en Salamandra", width: 1400, height: 1400 },
 upcycling: { src: upcycling.url, alt: "Trabajo manual sobre una prenda entre telas y materiales de upcycling en Salamandra", width: 933, height: 1400 },
 drag: { src: drag.url, alt: "Diseño DRAGs de NiCe: conjunto escénico rosa con tocado y falda amplia", width: 735, height: 851 },
 canvas: { src: canvas.url, alt: "Mochila de lona clara estampada con flores azules sobre fondo negro", width: 1080, height: 1080 },
 jute: { src: jute.url, alt: "Mochila de yute natural con cierre de cordón sobre fondo negro", width: 1080, height: 1080 },
 linen: { src: linen.url, alt: "Parte posterior de una mochila de lienzo con tiras de tela sobre fondo negro", width: 1080, height: 1080 },
 jutePouch: { src: jutePouch.url, alt: "Saquito de yute natural atado con cordón sobre fondo negro", width: 1080, height: 1080 },
 linenPouch: { src: linenPouch.url, alt: "Saquito alargado de lienzo claro con cierre de cordón sobre fondo negro", width: 1080, height: 1080 },
} as const;
