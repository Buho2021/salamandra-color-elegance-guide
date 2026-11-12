import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MonthlyShowcaseSection from "@/components/MonthlyShowcaseSection";
import { Button } from "@/components/ui/button";
import { capsuleArchive } from "@/lib/capsule-archive";
import NotFound from "./NotFound";
import { useEditorialFonts } from "@/hooks/use-editorial-fonts";

const CapsuleArchive = () => {
  useEditorialFonts();
  const { capsuleId } = useParams();
  const edition = capsuleArchive.find(capsule => capsule.id === capsuleId);
  if (capsuleId && !edition) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28">
        <div className="container-narrow px-6">
          <Button variant="link" className="px-0" asChild>
            <Link to={edition ? "/archivo" : "/colores-que-comunican"}><ArrowLeft aria-hidden="true" />{edition ? "Todas las vitrinas" : "Volver al inicio"}</Link>
          </Button>
        </div>
        {edition ? <MonthlyShowcaseSection edition={edition} archived /> : (
          <section className="section-padding" aria-labelledby="archive-heading">
            <div className="container-narrow">
              <div className="text-center mb-12">
                <p className="showcase-mono showcase-wine text-xs mb-4">LAS GUÍAS DEL MES</p>
                <h1 id="archive-heading" className="showcase-serif text-4xl sm:text-5xl text-charcoal">Archivo de vitrinas</h1>
                <p className="text-taupe mt-5">Por ahora, la colección comienza con octubre.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {capsuleArchive.map(capsule => (
                  <article key={capsule.id} className="min-w-0">
                    <Link to={`/archivo/${capsule.id}`} className="block group" aria-label={`Consultar cápsula de ${capsule.month}: ${capsule.category}`}>
                      <div className="showcase-image aspect-[4/5] rounded-md overflow-hidden border border-border">
                        <img src={capsule.images[0]} alt={capsule.pieces[0]?.name} className="w-full h-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-105" />
                      </div>
                    </Link>
                    <p className="showcase-mono showcase-gold text-xs mt-5 mb-2">{capsule.month} · {capsule.pieces.length} piezas</p>
                    <h2 className="showcase-serif text-2xl text-charcoal">{capsule.category}</h2>
                    <Button variant="link" className="px-0 mt-2" asChild>
                      <Link to={`/archivo/${capsule.id}`}>Consultar cápsula <ArrowUpRight aria-hidden="true" /></Link>
                    </Button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CapsuleArchive;