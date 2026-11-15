import { test, expect } from "bun:test";
import { groupForFile, galleryFor, galleryPhotos } from "../src/lib/galleries";
import { keychainLines, keychainLink, niceDesignLink, materials, bagModels, upcyclingQuoteLink, upcyclingServices, niceAppointmentLink } from "../src/lib/product-catalog";

test("bag prefixes map to their material gallery", () => {
  expect(groupForFile("bolso-cambrella-troquelado-3.jpg")).toBe("bolso-cambrella");
  expect(groupForFile("bolso-lona-mochila.jpg")).toBe("bolso-lona");
  expect(groupForFile("bolso-lienzo-cordon-yute.webp")).toBe("bolso-lienzo");
  expect(groupForFile("bolso-yute-tote.png")).toBe("bolso-yute");
});
test("clothes, upcycling, keychain and couture prefixes map to their galleries", () => {
  expect(groupForFile("clothes-coleccion-1.jpg")).toBe("clothes-coleccion");
  expect(groupForFile("clothes-disenos-2.jpg")).toBe("clothes-disenos");
  expect(groupForFile("clothes-lifestyle-3.jpg")).toBe("clothes-lifestyle");
  expect(groupForFile("upcycling-4.jpg")).toBe("upcycling");
  expect(groupForFile("llavero-futbol-1.jpg")).toBe("llavero-futbol");
  expect(groupForFile("llavero-rock-6.jpg")).toBe("llavero-rock");
  expect(groupForFile("altacostura-1.jpg")).toBe("altacostura");
  expect(groupForFile("altacostura-taller-2.jpg")).toBe("altacostura-taller");
  expect(groupForFile("altacostura-infantil-4.jpg")).toBe("altacostura-infantil");
  expect(groupForFile("drag-1.jpg")).toBe("drag");
  expect(groupForFile("foto-sin-prefijo.jpg")).toBeUndefined();
});
test("bag photos sit in their material block, older photos first", () => {
  expect(galleryFor("bolso-cambrella").map(p => p.file)).toEqual(["bolso-cambrella-troquelado", "bolso-cambrella-cordon", "bolso-cambrella-blanco"]);
  expect(galleryFor("bolso-lona").map(p => p.file)).toEqual(["mochila-lona-estampada", "mochila-lona-estampada-2", "bolso-lona-mochila-mensaje", "bolso-lona-tote-eco", "bolso-lona-navidad"]);
  expect(galleryFor("bolso-lienzo")).toHaveLength(13);
  expect(galleryFor("bolso-yute")).toHaveLength(8);
});
test("the six photo batches fill every gallery that was waiting for photos", () => {
  expect(galleryFor("clothes-coleccion")).toHaveLength(10);
  expect(galleryFor("clothes-disenos")).toHaveLength(10);
  expect(galleryFor("clothes-lifestyle")).toHaveLength(10);
  expect(galleryFor("upcycling")).toHaveLength(10);
  expect(galleryPhotos.some(p => p.file.startsWith("altacostura-vestido-"))).toBe(false);
});
test("every batch photo lands in the gallery its file prefix names", () => {
  for (const p of galleryPhotos.filter(p => groupForFile(p.file))) expect(p.group).toBe(groupForFile(p.file)!);
  expect(new Set(galleryPhotos.map(p => p.file)).size).toBe(galleryPhotos.length);
});
test("every gallery photo has Spanish alt text", () => { for (const p of galleryPhotos) expect(p.alt.length).toBeGreaterThan(10); });
test("lona and lienzo are separate materials", () => { expect(materials.map(m => m.name)).toEqual(["Cambrella", "Lona", "Lienzo", "Yute"]); expect(bagModels.filter(m => m.material === "Lienzo").map(m => m.model)).toEqual(["Bolso promocional"]); });
test("upcycling offers the four alternatives", () => { expect(upcyclingServices.map(s => s.name)).toEqual(["Parches y bordados", "Personalización con serigrafía", "Reconstrucción con retazos", "Rediseño de prendas que ya tienes"]); });
test("upcycling quote opens WhatsApp with the chosen alternative", () => { const link = new URL(upcyclingQuoteLink("retazos")); expect(link.origin + link.pathname).toBe("https://wa.me/593987970263"); expect(link.searchParams.get("text")).toBe("Hola Salamandra, quiero cotizar un servicio de upcycling: Reconstrucción con retazos."); expect(() => upcyclingQuoteLink("otro")).toThrow(); });
test("Alta Costura appointment opens WhatsApp", () => { expect(new URL(niceAppointmentLink()).searchParams.get("text")).toBe("Hola Salamandra, quiero agendar una cita de Alta Costura con NiCe."); });
test("keychain lines are Deportivos and Rockeros, each ordered through WhatsApp", () => {
  expect(keychainLines.map(l => [l.name, l.group])).toEqual([["Deportivos", "llavero-futbol"], ["Rockeros", "llavero-rock"]]);
  const link = new URL(keychainLink("Rockeros"));
  expect(link.origin + link.pathname).toBe("https://wa.me/593987970263");
  expect(link.searchParams.get("text")).toBe("Hola Salamandra, quiero pedir llaveros rockeros.");
});
test("lots 7 and 8 fill Deportivos (boxed collection first) and Rockeros", () => {
  const futbol = galleryFor("llavero-futbol").map(p => p.file);
  expect(futbol).toHaveLength(10);
  expect(futbol[0]).toBe("llavero-futbol-1");
  expect(galleryFor("llavero-rock").map(p => p.file)).toEqual(["llavero-rock-1", "llavero-rock-2", "llavero-rock-3", "llavero-rock-4", "llavero-rock-5", "llavero-rock-6"]);
});
test("NiCe galleries book a made-to-measure design through WhatsApp", () => {
  const link = new URL(niceDesignLink("DRAGs"));
  expect(link.origin + link.pathname).toBe("https://wa.me/593987970263");
  expect(link.searchParams.get("text")).toBe("Hola Salamandra, quiero agendar un diseño a medida de DRAGs con NiCe.");
});
test("lot 9 fills Alta Costura (fuchsia cape dress first) and the workshop block", () => {
  const couture = galleryFor("altacostura").map(p => p.file);
  expect(couture).toHaveLength(8);
  expect(couture[0]).toBe("altacostura-4");
  expect(couture.every(f => /^altacostura-\d$/.test(f))).toBe(true);
  expect(galleryFor("altacostura-taller").map(p => p.file)).toEqual(["altacostura-taller-1", "altacostura-taller-2"]);
});
test("lot 10 fills Alta Costura Infantil and the DRAGs gallery", () => {
  expect(galleryFor("altacostura-infantil").map(p => p.file)).toEqual(["altacostura-infantil-1", "altacostura-infantil-2", "altacostura-infantil-3", "altacostura-infantil-4", "altacostura-infantil-extra-1", "altacostura-infantil-extra-2", "altacostura-infantil-extra-4", "altacostura-infantil-extra-5", "altacostura-infantil-extra-6"]);
  expect(galleryFor("drag").map(p => p.file)).toEqual(["drag-1", "drag-2"]);
});
