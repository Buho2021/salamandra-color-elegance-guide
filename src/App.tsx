import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import IndexEN from "./pages/IndexEN";
import Salamandra from "./pages/Salamandra";
import BrandUpcoming from "./pages/BrandUpcoming";
import { upcomingPages } from "./lib/salamandra";
import NotFound from "./pages/NotFound";
import Quiz from "./pages/Quiz";
import CapsuleArchive from "./pages/CapsuleArchive";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Salamandra />} />
          {upcomingPages.map(page => <Route key={page.path} path={page.path} element={<BrandUpcoming title={page.label} />} />)}
          <Route path="/colores-que-comunican" element={<Index />} />
          <Route path="/en/colores-que-comunican" element={<IndexEN />} />
          <Route path="/en" element={<Navigate to="/en/colores-que-comunican" replace />} />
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
