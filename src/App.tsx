import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { redirectKeepingQuery } from "./lib/seo";
import Index from "./pages/Index";
import IndexEN from "./pages/IndexEN";
import Salamandra from "./pages/Salamandra";
import ColorConsulting from "./pages/ColorConsulting";
import Events from "./pages/Events";
import Journal from "./pages/Journal";
import JournalArticle from "./pages/JournalArticle";
import Contact from "./pages/Contact";
import ConsciousFashion from "./pages/ConsciousFashion";
import CorporateBags from "./pages/CorporateBags";
import EcologicalAccessories from "./pages/EcologicalAccessories";
import SalamandraClothes from "./pages/SalamandraClothes";
import Nice from "./pages/Nice";
import NotFound from "./pages/NotFound";
import Quiz from "./pages/Quiz";
import CapsuleArchive from "./pages/CapsuleArchive";
import SiteMetadata from "./components/SiteMetadata";
import FloatingWhatsApp from "./components/salamandra/FloatingWhatsApp";
import MembershipSlideIn from "./components/salamandra/MembershipSlideIn";
import PixelClickTracker from "./components/salamandra/PixelClickTracker";

const queryClient = new QueryClient();

/** Redirects while keeping the query string (e.g. the Google Ads gclid) and hash. */
const RedirectKeepingQuery = ({ to }: { to: string }) => {
  const { search, hash } = useLocation();
  return <Navigate to={redirectKeepingQuery(to, search, hash)} replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SiteMetadata />
        <FloatingWhatsApp />
        <MembershipSlideIn />
        <PixelClickTracker />
        <Routes>
          <Route path="/" element={<Salamandra />} />
          <Route path="/moda-consciente" element={<ConsciousFashion />} />
          <Route path="/moda-consciente/bolsos-empresas" element={<CorporateBags />} />
          <Route path="/moda-consciente/accesorios" element={<EcologicalAccessories />} />
          <Route path="/moda-consciente/salamandra-clothes" element={<SalamandraClothes />} />
          <Route path="/nice" element={<Nice />} />
          <Route path="/asesoria-de-color" element={<ColorConsulting />} />
          <Route path="/eventos" element={<Events />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<JournalArticle />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/colores-que-comunican" element={<Index />} />
          <Route path="/en/colores-que-comunican" element={<IndexEN />} />
          <Route path="/en" element={<RedirectKeepingQuery to="/en/colores-que-comunican" />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/archivo" element={<CapsuleArchive />} />
          <Route path="/archivo/:capsuleId" element={<CapsuleArchive />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
