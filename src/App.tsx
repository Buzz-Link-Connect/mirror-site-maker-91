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
import Pricing from "./pages/Pricing";
import Reviews from "./pages/Reviews";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Estimate from "./pages/Estimate";
import SuburbPage from "./pages/SuburbPage";
import NotFound from "./pages/NotFound";
import {
  BlockedDrains, HotWater, LeakDetection, GasFitting, Emergency,
  ToiletRepairs, CCTVDrainInspections, DishwasherInstallation,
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
      { path: "/services/gas-fitting", element: <GasFitting /> },
      { path: "/services/emergency", element: <Emergency /> },
      { path: "/services/toilet-repairs", element: <ToiletRepairs /> },
      { path: "/services/cctv-drain-inspections", element: <CCTVDrainInspections /> },
      { path: "/services/dishwasher-installation", element: <DishwasherInstallation /> },
      { path: "/areas", element: <Areas /> },
      { path: "/areas/:slug", element: <SuburbPage /> },
      { path: "/pricing", element: <Pricing /> },
      { path: "/reviews", element: <Reviews /> },
      { path: "/blog", element: <Blog /> },
      { path: "/blog/:slug", element: <BlogPost /> },
      { path: "/estimate", element: <Estimate /> },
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
