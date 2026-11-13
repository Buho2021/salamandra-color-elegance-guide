import type { ReactNode } from "react";
import BrandHeader from "./BrandHeader";
import BrandFooter from "./BrandFooter";
import MembershipBar from "./MembershipBar";
import type { BrandLocale } from "@/lib/salamandra";

/** Global Salamandra header + membership sub-bar + global footer around unchanged membership content. */
const MembershipLayout = ({ locale = "es", children }: { locale?: BrandLocale; children: ReactNode }) => (
  <div className="min-h-screen bg-background">
    <BrandHeader locale={locale} subNav={<MembershipBar locale={locale} />} />
    {/* Offsets content by the sub-bar so the original page spacing below the main header is kept. */}
    <div aria-hidden="true" style={{ height: "var(--brand-subnav-height, 2.75rem)" }} />
    {children}
    <BrandFooter locale={locale} />
  </div>
);
export default MembershipLayout;
