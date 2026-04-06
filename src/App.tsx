import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";
import Header from "@/components/Header";
import GhostCursor from '@/components/GhostCursor';
import Footer from '@/components/Footer';
import Index from "./pages/Index";
import Catalog from "./pages/Catalog";
import ServiceDetail from "./pages/ServiceDetail";
import Cart from "./pages/Cart";

import Privacy from "./pages/Privacy";
import Offer from "./pages/Offer";
import Admin from "./pages/Admin";
import CasePage from "./pages/CasePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <Toaster />
        <BrowserRouter>
          <Header />
          <GhostCursor
            color="#C89B2A"
            brightness={1.95}
            edgeIntensity={0.1}
            trailLength={40}
            inertia={0.42}
            grainIntensity={0.028}
            bloomStrength={0.24}
            bloomRadius={1.05}
            bloomThreshold={0.018}
            fadeDelayMs={850}
            fadeDurationMs={1350}
            zIndex={20}
          />
          <main>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/service/:id" element={<ServiceDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/case/:id" element={<CasePage />} />
              
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/offer" element={<Offer />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
