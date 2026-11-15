import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { footerPromo, membershipCopy, membershipPromos, type MembershipPromoKey } from "@/lib/membership";
import type { BrandLocale } from "@/lib/salamandra";
import { MembershipCheckoutButton, QuizButton } from "./MembershipButtons";

/** Reusable contextual membership banner; copy adapts to each page through membershipPromos. */
const MembershipCTA = ({ page, className }: { page: MembershipPromoKey; className?: string }) => {
  const promo = membershipPromos[page];
  const t = membershipCopy.es;
  return (
    <aside aria-labelledby={`membresia-${page}-title`} className={cn("rounded-lg border border-charcoal/10 bg-rose/30 p-6 sm:p-10 lg:p-12", className)}>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="inline-flex items-center gap-2 text-xs text-rose-dark mb-4"><Sparkles aria-hidden="true" className="h-3.5 w-3.5" />{promo.eyebrow} · MEMBRESÍA</p>
          <h2 id={`membresia-${page}-title`} className="font-heading text-3xl sm:text-4xl italic tracking-normal text-charcoal text-balance">{promo.title}</h2>
          <p className="mt-4 text-taupe leading-relaxed max-w-xl">{promo.text}</p>
        </div>
        <div className="flex flex-col gap-3 lg:items-end">
          <div className="flex flex-col sm:flex-row gap-3">
            <MembershipCheckoutButton size="lg" className="rounded-full px-6 tracking-normal" />
            <QuizButton size="lg" className="rounded-full px-6 tracking-normal" />
          </div>
          <p className="text-xs text-taupe">{t.priceLine}</p>
        </div>
      </div>
    </aside>
  );
};
export default MembershipCTA;

/** Membership band shown right above the global footer on every page. */
export const MembershipFooterBand = ({ locale = "es" }: { locale?: BrandLocale }) => {
  const t = membershipCopy[locale];
  const promo = footerPromo[locale];
  return (
    <section aria-labelledby="membresia-pie-title" className="bg-secondary border-t border-charcoal/10 px-6 md:px-12 py-14 md:py-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <p className="text-xs text-taupe mb-3">{promo.eyebrow}</p>
          <h2 id="membresia-pie-title" className="font-heading text-3xl sm:text-4xl italic tracking-normal text-charcoal text-balance">{promo.title}</h2>
          <p className="mt-3 text-sm text-taupe">{t.priceLine}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <MembershipCheckoutButton locale={locale} size="lg" className="rounded-full px-6 tracking-normal" />
          <QuizButton locale={locale} size="lg" className="rounded-full px-6 tracking-normal" />
        </div>
      </div>
    </section>
  );
};
