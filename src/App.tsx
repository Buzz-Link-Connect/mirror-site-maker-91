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
import BlogAdmin from "./pages/BlogAdmin";
import Estimate from "./pages/Estimate";
import SuburbPage from "./pages/SuburbPage";
import EmergencyMelbourne from "./pages/EmergencyMelbourne";
import TwentyFourHourMelbourne from "./pages/TwentyFourHourMelbourne";
import PropertyManagers from "./pages/PropertyManagers";
import SchemaValidator from "./pages/SchemaValidator";
import NotFound from "./pages/NotFound";
import RedirectTo from "@/components/RedirectTo";
import {
  BlockedDrains, CCTVDrainInspections, DrainRelining, BurstPipes,
  LeakDetection, GasRepairs, GasInstallations, LeakingTapsToilets,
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
      { path: "/services/cctv-drain-inspections", element: <CCTVDrainInspections /> },
      { path: "/services/drain-relining", element: <DrainRelining /> },
      { path: "/services/burst-pipes", element: <BurstPipes /> },
      { path: "/services/leak-detection", element: <LeakDetection /> },
      { path: "/services/gas-repairs", element: <GasRepairs /> },
      { path: "/services/gas-installations", element: <GasInstallations /> },
      { path: "/services/leaking-taps-toilets", element: <LeakingTapsToilets /> },
      { path: "/areas", element: <Areas /> },
      { path: "/areas/:slug", element: <SuburbPage /> },
      { path: "/emergency-plumber-melbourne", element: <EmergencyMelbourne /> },
      { path: "/24-hour-plumber-melbourne", element: <TwentyFourHourMelbourne /> },
      { path: "/property-managers", element: <PropertyManagers /> },
      { path: "/pricing", element: <Pricing /> },
      { path: "/reviews", element: <Reviews /> },
      { path: "/learning-centre", element: <Blog /> },
      { path: "/blog", element: <RedirectTo to="/learning-centre" /> },
      { path: "/resources", element: <RedirectTo to="/learning-centre" /> },
      { path: "/blog/:slug", element: <BlogPost /> },
      { path: "/blog-admin", element: <BlogAdmin /> },
      { path: "/estimate", element: <Estimate /> },
      { path: "/contact", element: <Contact /> },
      { path: "/internal/schema-validator", element: <SchemaValidator /> },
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
