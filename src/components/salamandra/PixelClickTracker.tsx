import { useEffect } from "react";
import {
  claimQuizCompletion,
  googleAdsConversionForHref,
  loadGoogleAds,
  openAfterConversion,
  parseQuizMessage,
  pixelEventForHref,
  quizCompletionEvents,
  trackGoogleAdsConversion,
  trackPixel,
} from "@/lib/membership";

const reportedQuizCompletions = new Set<string>();

function opensInSameTab(link: HTMLAnchorElement, event: MouseEvent) {
  const target = (link.getAttribute("target") || "_self").toLowerCase();
  return target === "_self" && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && !link.hasAttribute("download");
}

/**
 * Site-wide ad tracking. Membership checkout links: Pixel InitiateCheckout + Google Ads "Clic membresía".
 * Quiz result shown (once per completion): Pixel Lead + Google Ads "Quiz completado".
 */
export default function PixelClickTracker() {
  useEffect(() => {
    void loadGoogleAds();

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const pixelEvent = pixelEventForHref(link.href, window.location.origin);
      if (pixelEvent) trackPixel(pixelEvent);
      const conversion = googleAdsConversionForHref(link.href, window.location.origin);
      if (!conversion) return;
      if (opensInSameTab(link, event) && !event.defaultPrevented) {
        event.preventDefault();
        openAfterConversion(link.href, conversion);
      } else {
        trackGoogleAdsConversion(conversion);
      }
    };

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const message = parseQuizMessage(event.data);
      if (!message) return;
      if (message.type === "membership-checkout") trackGoogleAdsConversion("membershipClick");
      else if (claimQuizCompletion(message.id, reportedQuizCompletions)) {
        trackPixel(quizCompletionEvents.pixel);
        trackGoogleAdsConversion(quizCompletionEvents.googleAds);
      }
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("message", onMessage);
    };
  }, []);
  return null;
}
