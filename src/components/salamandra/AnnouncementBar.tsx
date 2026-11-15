import { forwardRef, useState } from "react";
import { X } from "lucide-react";
import { ANNOUNCEMENT_SESSION_KEY, membership, membershipCopy } from "@/lib/membership";
import type { BrandLocale } from "@/lib/salamandra";

const wasClosed = () => { try { return sessionStorage.getItem(ANNOUNCEMENT_SESSION_KEY) === "1"; } catch { return false; } };

/** Thin closable membership notice at the very top of every page (stays closed for the session). */
const AnnouncementBar = forwardRef<HTMLDivElement, { locale?: BrandLocale }>(({ locale = "es" }, ref) => {
  const [closed, setClosed] = useState(wasClosed);
  const t = membershipCopy[locale];
  const close = () => { setClosed(true); try { sessionStorage.setItem(ANNOUNCEMENT_SESSION_KEY, "1"); } catch { /* storage unavailable */ } };
  return (
    <div ref={ref}>
      {!closed && <div className="bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto pl-4 pr-1 sm:px-12 min-h-9 py-1.5 flex items-center justify-center gap-2 relative">
          <p className="text-[11px] sm:text-xs text-center leading-snug tracking-normal pr-7 sm:pr-0">
            {t.announcement}{" "}
            <a href={membership.checkoutUrl} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4 decoration-cream/40 hover:decoration-cream whitespace-nowrap">→ {t.announcementCta}</a>
          </p>
          <button type="button" onClick={close} aria-label={t.announcementClose} className="absolute right-1 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-cream/70 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60"><X aria-hidden="true" className="h-4 w-4" /></button>
        </div>
      </div>}
    </div>
  );
});
AnnouncementBar.displayName = "AnnouncementBar";
export default AnnouncementBar;
