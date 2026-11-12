import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
export default function ServiceHero({ title, subtitle, image, alt }: { title: string; subtitle: string; image: string; alt: string }) {
  return <section className="relative overflow-hidden"><img src={image} alt={alt} width={1536} height={1024} fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" /><div className="absolute inset-0 bg-cream/80" /><div className="section-padding relative max-w-7xl mx-auto"><Link to="/" className="inline-flex items-center gap-2 text-sm mb-10"><ArrowLeft className="w-4 h-4" />Salamandra</Link><h1 className="font-heading italic tracking-normal text-4xl sm:text-5xl lg:text-6xl leading-none max-w-3xl text-balance">{title}</h1><p className="mt-6 max-w-xl text-charcoal/80 leading-relaxed text-lg">{subtitle}</p></div></section>;
}
