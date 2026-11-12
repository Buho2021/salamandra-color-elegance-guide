import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductLayout } from '@/components/salamandra/ProductLayout';
import ServiceHero from '@/components/salamandra/ServiceHero';
import { Button } from '@/components/ui/button';
import { journalArticles } from '@/lib/journal';
import editorial from '@/assets/salamandra-editorial.jpg';
export default function Journal() { return <ProductLayout><ServiceHero title="Journal" subtitle="Miradas sobre moda consciente, color y prendas con una nueva historia." image={editorial} alt="Editorial de moda consciente" /><section className="section-padding"><div className="max-w-7xl mx-auto"><div className="grid md:grid-cols-3 gap-8">{journalArticles.map(a => <article key={a.slug} className="rounded-lg overflow-hidden border border-border bg-card flex flex-col"><Link to={`/journal/${a.slug}`} tabIndex={-1} aria-hidden="true"><img src={a.image} alt={`Ilustración del artículo: ${a.title}`} width={1536} height={1024} loading="lazy" className="w-full aspect-[4/3] object-cover" /></Link><div className="p-6 flex flex-col flex-1"><p className="text-xs text-rose-dark">Borrador · {a.category}</p><h2 className="font-heading italic tracking-normal text-3xl my-5">{a.title}</h2><p className="text-sm text-taupe leading-relaxed mb-6">{a.paragraphs[0]}</p><Button variant="link" className="tracking-normal p-0 justify-start mt-auto" asChild><Link to={`/journal/${a.slug}`}>Leer artículo<ArrowRight /></Link></Button></div></article>)}</div></div></section></ProductLayout>; }
