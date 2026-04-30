import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Areas from "./pages/Areas";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import {
  BlockedDrains, HotWater, LeakDetection, TapsToilets, GasFitting, Emergency, Commercial,
} from "./pages/services";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/services", element: <Services /> },
      { path: "/services/blocked-drains", element: <BlockedDrains /> },
      { path: "/services/hot-water", element: <HotWater /> },
      { path: "/services/leak-detection", element: <LeakDetection /> },
      { path: "/services/taps-toilets", element: <TapsToilets /> },
      { path: "/services/gas-fitting", element: <GasFitting /> },
      { path: "/services/emergency", element: <Emergency /> },
      { path: "/services/commercial", element: <Commercial /> },
      { path: "/areas", element: <Areas /> },
      { path: "/contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <RouterProvider router={router} />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
