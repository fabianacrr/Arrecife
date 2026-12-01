import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Index from "./pages/Index";
import {
  AboutPage,
  CollectionsPage,
  ProductsPage,
  ProductPage,
} from "./pages/SitePages";
import {
  CartPage,
  PersonalizedPage,
} from "./pages/CommercePages";
import { CheckoutPage } from "./pages/PaymentPages";
import { CartProvider } from "./lib/cart";
import "lenis/dist/lenis.css";
import SmoothScroll from "./components/motion/SmoothScroll";

const queryClient = new QueryClient();

const App = () => (
  <SmoothScroll>
    <QueryClientProvider client={queryClient}>
      <CartProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<Index />} />
                  <Route path="/produtos" element={<ProductsPage />} />
                  <Route path="/produto/:id" element={<ProductPage />} />
                  <Route path="/produto" element={<ProductPage />} />
                  <Route path="/colecoes" element={<CollectionsPage />} />
                  <Route path="/colecoes/:slug" element={<ProductsPage />} />
                  <Route path="/carrinho" element={<CartPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/sobre" element={<AboutPage />} />
                  <Route
                    path="/personalizados"
                    element={<PersonalizedPage />}
                  />
                  <Route path="*" element={<ProductsPage />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
      </CartProvider>
    </QueryClientProvider>
  </SmoothScroll>
);

createRoot(document.getElementById("root")!).render(<App />);
