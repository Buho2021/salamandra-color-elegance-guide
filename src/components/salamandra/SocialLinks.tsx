import { Facebook, Instagram, type LucideProps } from "lucide-react";
import { brandSocials, type BrandLocale } from "@/lib/salamandra";
import { cn } from "@/lib/utils";

/** Line TikTok mark drawn with the same stroke style as the lucide icons. */
const TikTok = ({ className, ...props }: LucideProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...(props as object)}>
    <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
    <path d="M14 3c.4 2.8 2.2 4.6 5 5" />
  </svg>
);

const icons = { Instagram, Facebook, TikTok } as const;

type Props = { className?: string; linkClassName?: string; showHandle?: boolean; locale?: BrandLocale };

const SocialLinks = ({ className, linkClassName, showHandle = false, locale = "es" }: Props) => (
  <ul className={cn("flex flex-wrap gap-5", className)}>
    {brandSocials.map(({ network, handle, url }) => {
      const Icon = icons[network];
      return (
        <li key={network}>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={locale === "en" ? `Salamandra on ${network}: ${handle} (opens in a new tab)` : `${network} de Salamandra: ${handle} (se abre en una pestaña nueva)`} className={cn("inline-flex items-center gap-2 transition-colors", linkClassName)}>
            <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{showHandle ? `${network} · ${handle}` : network}</span>
          </a>
        </li>
      );
    })}
  </ul>
);

export default SocialLinks;
