import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { membershipNav, type BrandLocale } from "@/lib/salamandra";

type Props = { locale?: BrandLocale; onQuiz?: boolean };

/** Thin secondary bar shown under the global Salamandra header on every membership page. */
const MembershipBar = ({ locale = "es", onQuiz = false }: Props) => {
  const m = membershipNav[locale];
  return (
    <nav aria-label={m.name} className="border-t border-charcoal/10 bg-secondary">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-12 min-h-11 py-1.5 flex flex-wrap items-center justify-between gap-x-2 sm:gap-x-3 gap-y-1.5">
        {onQuiz
          ? <Link to={m.home} className="inline-flex items-center gap-1.5 text-[11px] sm:text-sm font-medium text-charcoal whitespace-nowrap hover:text-rose-dark transition-colors"><ArrowLeft aria-hidden="true" className="w-4 h-4" />{m.back}</Link>
          : <Link to={m.home} className="font-heading italic text-[15px] sm:text-xl whitespace-nowrap leading-none text-charcoal tracking-normal hover:text-rose-dark transition-colors">{m.name}</Link>}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {!onQuiz && <Button variant="heroOutline" size="sm" className="h-7 px-2.5 text-[11px] sm:h-8 sm:px-3 sm:text-xs" asChild><Link to={m.quiz.path}>{m.quiz.label}</Link></Button>}
          <Button variant="hero" size="sm" className="h-7 px-2.5 text-[11px] sm:h-8 sm:px-3 sm:text-xs shadow-none hover:shadow-none" asChild>
            <a href={m.checkout.url} {...(m.checkout.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{m.checkout.label}</a>
          </Button>
        </div>
      </div>
    </nav>
  );
};
export default MembershipBar;
