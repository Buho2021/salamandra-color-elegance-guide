import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { membership, membershipCopy } from "@/lib/membership";
import type { BrandLocale } from "@/lib/salamandra";

type Props = Pick<ButtonProps, "variant" | "size" | "className"> & { locale?: BrandLocale; label?: string };

/** Opens the membership checkout in a new tab; the global Pixel tracker records InitiateCheckout. */
export const MembershipCheckoutButton = ({ locale = "es", label, variant = "hero", size = "xl", className }: Props) => (
  <Button variant={variant} size={size} className={className ?? "px-6 tracking-normal"} asChild>
    <a href={membership.checkoutUrl} target="_blank" rel="noopener noreferrer">{label ?? membershipCopy[locale].checkout}<ArrowUpRight aria-hidden="true" /></a>
  </Button>
);

/** Goes to the free quiz; Lead is recorded when the quiz shows its result. */
export const QuizButton = ({ locale = "es", label, variant = "heroOutline", size = "xl", className }: Props) => (
  <Button variant={variant} size={size} className={className ?? "px-6 tracking-normal"} asChild>
    <Link to={membership.quizPath}>{label ?? membershipCopy[locale].quiz}<ArrowRight aria-hidden="true" /></Link>
  </Button>
);
