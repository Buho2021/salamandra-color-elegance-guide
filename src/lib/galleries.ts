import { realPhotos } from "./real-photos";
import { batchPhotos } from "./gallery-batches";

/**
 * Regla de ubicación: cada foto nueva se coloca según el prefijo de su nombre de archivo.
 * bolso-cambrella-*, bolso-lona-*, bolso-lienzo-*, bolso-yute-* → bloques de material en /moda-consciente/bolsos-empresas
 * clothes-coleccion-*, clothes-disenos-*, clothes-lifestyle-* → galerías de /moda-consciente/salamandra-clothes
 * upcycling-* → mosaico Upcycling · llavero-futbol-* → Deportivos en /moda-consciente/accesorios · altacostura-* → Alta Costura en /nice
 */
export const galleryGroups = [
  "bolso-cambrella", "bolso-lona", "bolso-lienzo", "bolso-yute",
  "clothes-coleccion", "clothes-disenos", "clothes-lifestyle",
  "upcycling", "llavero-futbol", "altacostura",
] as const;
export type GalleryGroup = typeof galleryGroups[number];
export type GalleryPhoto = { file: string; group: GalleryGroup; src: string; alt: string; width: number; height: number; caption?: string };
type PhotoSource = { src: string; alt: string; width: number; height: number };

export function groupForFile(file: string): GalleryGroup | undefined {
  const name = file.toLowerCase().split("/").pop()!.replace(/\.[a-z0-9]+$/, "");
  return galleryGroups.find(group => name === group || name.startsWith(`${group}-`));
}

/** Fotos anteriores sin prefijo nuevo indican su grupo de forma explícita. */
function placed(file: string, photo: PhotoSource, options: { group?: GalleryGroup; caption?: string } = {}): GalleryPhoto {
  const group = options.group ?? groupForFile(file);
  if (!group) throw new Error(`Sin galería para ${file}`);
  return { file, group, caption: options.caption, ...photo };
}

export const galleryPhotos: GalleryPhoto[] = [
  placed("bolso-cambrella-troquelado", realPhotos.cambrellaDieCut, { caption: "Bolso troquelado" }),
  placed("bolso-cambrella-cordon", realPhotos.cambrellaCord, { caption: "Bolso con cordón" }),
  placed("mochila-lona-estampada", realPhotos.canvas, { group: "bolso-lona", caption: "Mochila estampada" }),
  placed("mochila-lona-estampada-2", realPhotos.canvasSecond, { group: "bolso-lona", caption: "Mochila estampada, detalle de cordones" }),
  placed("bolso-lienzo-cordon-yute", realPhotos.linenCord, { caption: "Bolso con cordón de yute" }),
  placed("bolso-lienzo-navidad", realPhotos.christmasBag, { caption: "Bolso navideño" }),
  placed("mochila-lienzo", realPhotos.linen, { group: "bolso-lienzo", caption: "Mochila" }),
  placed("saquito-lienzo", realPhotos.linenPouch, { group: "bolso-lienzo", caption: "Saquito con cordón" }),
  placed("bolso-yute-tote", realPhotos.juteTote, { caption: "Bolso tote" }),
  placed("mochila-yute", realPhotos.jute, { group: "bolso-yute", caption: "Mochila" }),
  placed("saquito-yute", realPhotos.jutePouch, { group: "bolso-yute", caption: "Saquito" }),
  placed("taller-upcycling", realPhotos.upcyclingWorkshop, { group: "upcycling" }),
  placed("taller-upcycling-2", realPhotos.upcycling, { group: "upcycling" }),
  ...batchPhotos.map(({ file, caption, ...photo }) => placed(file, photo, { caption })),
];

export function galleryFor(group: GalleryGroup) {
  return galleryPhotos.filter(photo => photo.group === group);
}
