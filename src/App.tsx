import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import { retiredRoutes } from "@/lib/site";

import Footer from '@/components/Footer';
import Index from "./pages/Index";
import Catalog from "./pages/Catalog";
import ServiceDetail from "./pages/ServiceDetail";

import Privacy from "./pages/Privacy";
import Offer from "./pages/Offer";
import ServiceExamples from "./pages/ServiceExamples";
import CaseDetail from "./pages/CaseDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <ScrollToTop />
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/service/:id" element={<ServiceDetail />} />
              {retiredRoutes.map(route => <Route key={route.path} path={route.path} element={<Navigate to={route.destination} replace />} />)}
              <Route path="/service/:id/examples" element={<ServiceExamples />} />
              <Route path="/case/:id" element={<Navigate to="/catalog" replace />} />
              <Route path="/cases/:slug" element={<CaseDetail />} />
              
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/offer" element={<Offer />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
