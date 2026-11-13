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
import canvasSecond from "@/assets/real/mochila-lona-estampada-2.webp.asset.json";
import printingDetail from "@/assets/real/detalle-serigrafia.webp.asset.json";
import sewingDetail from "@/assets/real/detalle-costura.webp.asset.json";
import jacketFront from "@/assets/real/chaqueta-salamandra-frente.webp.asset.json";
import jacketMannequin from "@/assets/real/chaqueta-salamandra-maniqui.webp.asset.json";
import jacketDetail from "@/assets/real/chaqueta-salamandra-detalle.webp.asset.json";
import jacketBack from "@/assets/real/chaqueta-salamandra-espalda.webp.asset.json";
import christmasBag from "@/assets/real/bolso-lienzo-navidad.webp.asset.json";
import juteTote from "@/assets/real/bolso-yute-tote.webp.asset.json";
import linenCord from "@/assets/real/bolso-lienzo-cordon-yute.webp.asset.json";
import printingDetailShare from "@/assets/real/detalle-serigrafia-share.jpg.asset.json";
import jacketShare from "@/assets/real/chaqueta-salamandra-frente-share.jpg.asset.json";
import cambrellaDieCut from "@/assets/real/bolso-cambrella-troquelado.webp.asset.json";
import cambrellaCord from "@/assets/real/bolso-cambrella-cordon.webp.asset.json";
import upcyclingWorkshop from "@/assets/real/taller-upcycling.webp.asset.json";
import upcyclingShare from "@/assets/real/taller-upcycling-share.jpg.asset.json";
export const realSharePhotos: Record<string, string> = { "/": printingShare.url, "/moda-consciente": processShare.url, "/moda-consciente/accesorios": processShare.url, "/nice": dragShare.url, "/moda-consciente/bolsos-empresas": printingDetailShare.url, "/moda-consciente/salamandra-clothes": jacketShare.url };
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
 canvasSecond: { src: canvasSecond.url, alt: "Mochila de lona con estampado floral azul y cordones sobre fondo negro", width: 1080, height: 1080 },
 printingDetail: { src: printingDetail.url, alt: "Detalle de un diseño estampado por serigrafía sobre tela clara", width: 1080, height: 720 },
 sewingDetail: { src: sewingDetail.url, alt: "Detalle de las costuras y unión de telas de un bolso artesanal de Salamandra", width: 1080, height: 720 },
 jacketFront: { src: jacketFront.url, alt: "Frente de la chaqueta Salamandra Clothes en naranja y negro, con cierre blanco y logo bordado", width: 787, height: 1400 },
 jacketMannequin: { src: jacketMannequin.url, alt: "Chaqueta Salamandra Clothes naranja y negra sobre maniquí, vista frontal", width: 787, height: 1400 },
 jacketDetail: { src: jacketDetail.url, alt: "Detalle del bolsillo, las costuras y el cierre de la chaqueta Salamandra Clothes", width: 787, height: 1400 },
 jacketBack: { src: jacketBack.url, alt: "Espalda de la chaqueta Salamandra Clothes naranja y negra con capucha", width: 787, height: 1400 },
 christmasBag: { src: christmasBag.url, alt: "Bolso de lienzo con estampado navideño y cierre de cordón sobre fondo negro", width: 1080, height: 1080 },
 juteTote: { src: juteTote.url, alt: "Bolso tote de yute natural con asas largas sobre fondo negro", width: 1080, height: 1080 },
 linenCord: { src: linenCord.url, alt: "Bolso de lienzo claro con cierre de cordón de yute sobre fondo negro", width: 1080, height: 1080 },
 cambrellaDieCut: { src: cambrellaDieCut.url, alt: "Bolso de cambrella verde con asa troquelada sobre fondo negro", width: 1080, height: 1080 },
 cambrellaCord: { src: cambrellaCord.url, alt: "Bolso de cambrella naranja con cierre de cordón sobre fondo negro", width: 1400, height: 933 },
 upcyclingWorkshop: { src: upcyclingWorkshop.url, alt: "Corte manual de una prenda blanca durante un proceso de upcycling en el taller de Salamandra", width: 933, height: 1400 },
} as const;
