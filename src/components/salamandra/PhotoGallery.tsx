import { useState, type KeyboardEvent } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GalleryPhoto } from "@/lib/galleries";

type Variant = "studio" | "mosaic";
type Props = { photos: readonly GalleryPhoto[]; label: string; variant?: Variant; className?: string };

const navButton = "absolute top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream";

/** Galería con lightbox. Sin fotos no renderiza nada, para no dejar espacios vacíos. */
const PhotoGallery = ({ photos, label, variant = "studio", className }: Props) => {
  const [open, setOpen] = useState<number | null>(null);
  if (!photos.length) return null;
  const current = open === null ? null : photos[open];
  const move = (step: number) => setOpen(index => index === null ? index : (index + step + photos.length) % photos.length);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
  };
  const columns = variant === "mosaic" ? (photos.length > 2 ? "columns-2 lg:columns-3" : "columns-2") : "";
  return <>
    <ul aria-label={label} className={cn(variant === "mosaic" ? `${columns} gap-4` : "grid grid-cols-2 gap-4", className)}>
      {photos.map((photo, index) => <li key={photo.file} className={variant === "mosaic" ? "mb-4 break-inside-avoid" : undefined}>
        <button type="button" onClick={() => setOpen(index)} aria-label={`Ampliar foto: ${photo.alt}`} className={cn("group block h-full w-full overflow-hidden rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", variant === "studio" && "bg-overlay text-cream")}>
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className={cn("w-full transition-transform duration-500 group-hover:scale-105", variant === "studio" ? "aspect-square object-contain" : "h-auto object-cover")} />
          {variant === "studio" && photo.caption && <span className="block px-4 py-3 text-sm">{photo.caption}</span>}
        </button>
      </li>)}
    </ul>
    <DialogPrimitive.Root open={current !== null} onOpenChange={value => { if (!value) setOpen(null); }}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-overlay/95 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content onKeyDown={onKeyDown} aria-describedby={undefined} className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 sm:p-12 text-cream focus:outline-none">
          {current && <>
            <DialogPrimitive.Title className="sr-only">{label}</DialogPrimitive.Title>
            <figure className="relative flex w-full max-w-5xl flex-col items-center">
              <img src={current.src} alt={current.alt} width={current.width} height={current.height} className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain" />
              <figcaption className="mt-4 flex w-full items-start justify-between gap-6 text-sm text-cream/80"><span>{current.caption ?? current.alt}</span><span className="shrink-0" aria-live="polite">{(open ?? 0) + 1} / {photos.length}</span></figcaption>
            </figure>
            {photos.length > 1 && <>
              <button type="button" onClick={() => move(-1)} aria-label="Foto anterior" className={cn(navButton, "left-2 sm:left-6")}><ChevronLeft className="h-6 w-6" /></button>
              <button type="button" onClick={() => move(1)} aria-label="Foto siguiente" className={cn(navButton, "right-2 sm:right-6")}><ChevronRight className="h-6 w-6" /></button>
            </>}
            <DialogPrimitive.Close aria-label="Cerrar galería" className={cn(navButton, "top-6 right-2 translate-y-0 sm:right-6")}><X className="h-5 w-5" /></DialogPrimitive.Close>
          </>}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  </>;
};
export default PhotoGallery;
