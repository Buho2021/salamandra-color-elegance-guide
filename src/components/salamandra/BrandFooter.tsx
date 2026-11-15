import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import SocialLinks from "@/components/salamandra/SocialLinks";
import { MembershipFooterBand } from "@/components/salamandra/MembershipCTA";
import { brandContact, brandNavigationFor, type BrandLocale } from "@/lib/salamandra";
import isotipo from "@/assets/brand/isotipo-hoja-crema.svg";

const copy = {
  es: { home: "Salamandra — Inicio", talk: "Conversemos", nav: "Menú del pie", socials: "Redes sociales" },
  en: { home: "Salamandra — Home", talk: "Let's talk", nav: "Footer menu", socials: "Social media" },
} as const;

const BrandFooter = ({ locale = "es" }: { locale?: BrandLocale }) => {
  const t = copy[locale];
  return (
    <>
    <MembershipFooterBand locale={locale} />
    <footer className="bg-charcoal text-cream px-6 md:px-12 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div><Link to="/" aria-label={t.home} className="flex items-center gap-3 font-heading text-4xl font-medium tracking-normal"><img src={isotipo} alt="" width={30} height={43} className="h-10 w-auto" />Salamandra.</Link><p className="font-body text-cream/70 text-xs uppercase tracking-[0.25em] mt-4">Moda consciente · Ecuador</p></div>
          <div><h2 className="font-body text-sm font-medium tracking-normal mb-5">{t.talk}</h2><address className="not-italic text-sm text-cream/80 space-y-4"><p>{brandContact.country}</p>{brandContact.phones.map(phone => <a className="block hover:text-cream" key={phone} href={`tel:${phone}`}>{phone}</a>)}<a href={brandContact.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-cream"><MessageCircle className="w-4 h-4" /> WhatsApp <ArrowUpRight className="w-4 h-4" /></a></address></div>
          <nav aria-label={t.nav} className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm content-start">{brandNavigationFor(locale).map(item => <Link key={item.path} to={item.path} className="text-cream/80 hover:text-cream">{item.label}</Link>)}</nav>
        </div>
        <div className="border-t border-cream/15 mt-12 pt-8 flex flex-col sm:flex-row justify-between gap-6 text-xs text-cream/60">
          <p>© {new Date().getFullYear()} Salamandra · Ecuador</p>
          <nav aria-label={t.socials}><SocialLinks locale={locale} linkClassName="text-cream/70 hover:text-cream" /></nav>
        </div>
      </div>
    </footer>
    </>
  );
};
export default BrandFooter;
