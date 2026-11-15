import { useEffect } from "react";
import { pixelEventForHref, trackPixel } from "@/lib/membership";

/** Fires Facebook Pixel events for every membership checkout (InitiateCheckout) and quiz (Lead) link on the site. */
export default function PixelClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const pixelEvent = pixelEventForHref(link.href, window.location.origin);
      if (pixelEvent) trackPixel(pixelEvent);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
