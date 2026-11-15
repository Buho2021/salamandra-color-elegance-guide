import { CalendarHeart, Palette, Shirt, Sparkles, Users } from "lucide-react";
import { membershipBenefits, membershipCopy } from "@/lib/membership";
import { MembershipCheckoutButton } from "./MembershipButtons";

const icons = [Palette, Shirt, Sparkles, Users];

/** "Qué recibes cada mes" strip right below the membership hero. */
const MembershipBenefits = () => (
  <section id="que-recibes" className="bg-charcoal text-cream section-padding scroll-mt-24" aria-labelledby="que-recibes-title">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div><p className="inline-flex items-center gap-2 text-xs text-cream/70 mb-4"><CalendarHeart aria-hidden="true" className="h-4 w-4" />CADA MES EN TU MEMBRESÍA</p><h2 id="que-recibes-title" className="font-heading text-4xl sm:text-5xl italic tracking-normal">Qué recibes cada mes</h2></div>
        <p className="text-sm text-cream/70">{membershipCopy.es.priceLine}</p>
      </div>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-cream/15 rounded-lg overflow-hidden">
        {membershipBenefits.map((benefit, i) => { const Icon = icons[i]; return (
          <li key={benefit.title} className="bg-charcoal p-6 sm:p-8">
            <Icon aria-hidden="true" className="h-6 w-6 text-rose mb-6" />
            <p className="text-xs text-cream/50 mb-2">0{i + 1}</p>
            <h3 className="font-heading text-2xl italic tracking-normal mb-3">{benefit.title}</h3>
            <p className="text-sm text-cream/75 leading-relaxed">{benefit.text}</p>
          </li>
        ); })}
      </ul>
      <MembershipCheckoutButton variant="elegant" className="mt-10 px-6 tracking-normal" />
    </div>
  </section>
);
export default MembershipBenefits;
