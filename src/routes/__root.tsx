import { useEffect } from "react";
import type { ReactNode } from "react";
import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Layout } from "@/components/Layout";
import NotFound from "@/pages/NotFound";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import appCss from "@/styles.css?url";

const SITE_TITLE = "Plumber Near Me — Melbourne's Eastern Suburbs | J.O. Plumbing";
const SITE_DESCRIPTION =
  "Looking for a plumber near you in Melbourne? Licensed local plumbers across 42 eastern suburbs. 24/7 emergencies, fixed prices in writing, often there within the hour.";
const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/c254b57e-0e31-4f7e-bd7e-6b6509849c2d";

const GTM_SNIPPET = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WXJ8XWQ6');`;

const GA4_SNIPPET = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-6MN8ZKY6C3', { send_page_view: false });`;

const CHAT_WIDGET_SNIPPET = `window.company_id = '6a7052cb1a2a748318768304';
var nlaiWidget = document.createElement('script');
nlaiWidget.src = 'https://api.nextlevelai.site/widget/widget.js';
document.getElementsByTagName('HEAD')[0].appendChild(nlaiWidget);`;

const OTTO_SNIPPET = `(function (s, e, a, r, c, h, l, o, g, y) {
  s["SearchAtlasOttoObject"] = c;
  (s[c] =
    s[c] ||
    function () {
      (s[c].q = s[c].q || []).push(arguments);
    }),
    (s[c].l = 1 * new Date());
  (h = e.createElement(a)), (l = e.getElementsByTagName(a)[0]);
  h.async = 1;
  h.src = r;
  l.parentNode.insertBefore(h, l);
})(
  window,
  document,
  "script",
  "https://sa.searchatlas.com/api/v2/otto-url-handler/REPLACE_WITH_OTTO_UUID/?nowprocket",
  "sa_otto"
);`;

const SA_DYNAMIC_SRC =
  "data:text/javascript;base64,dmFyIHNjcmlwdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoInNjcmlwdCIpO3NjcmlwdC5zZXRBdHRyaWJ1dGUoIm5vd3Byb2NrZXQiLCAiIik7c2NyaXB0LnNldEF0dHJpYnV0ZSgibml0cm8tZXhjbHVkZSIsICIiKTtzY3JpcHQuc3JjID0gImh0dHBzOi8vYWlzZW8uYnV6emxpbmsuY29tLmF1L3NjcmlwdHMvZHluYW1pY19vcHRpbWl6YXRpb24uanMiO3NjcmlwdC5kYXRhc2V0LnV1aWQgPSAiMDZmN2Y5NzUtN2JlOS00ZjllLWI3OTItZmNjNjZkMWZmMTYxIjtzY3JpcHQuaWQgPSAic2EtZHluYW1pYy1vcHRpbWl6YXRpb24tbG9hZGVyIjtkb2N1bWVudC5oZWFkLmFwcGVuZENoaWxkKHNjcmlwdCk7";

const LOCAL_BUSINESS_JSONLD = `{
  "@context": "https://schema.org",
  "@type": ["LocalBusiness","Plumber"],
  "@id": "https://joplumbing.com.au/#business",
  "name": "J.O. Plumbing",
  "alternateName": "JO Plumbing Australia",
  "description": "Licensed Melbourne plumber serving 42 eastern suburbs. Same-day blocked drains, 24/7 emergency burst pipes, gas, hot water, leak detection. Fixed pricing.",
  "image": "https://joplumbing.com.au/og.jpg",
  "logo": "https://joplumbing.com.au/og.jpg",
  "url": "https://joplumbing.com.au",
  "telephone": "+61489260640",
  "email": "info@joplumbing.com.au",
  "priceRange": "$$",
  "currenciesAccepted": "AUD",
  "paymentAccepted": "Cash, Credit Card, EFT",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "38 Mock St",
    "addressLocality": "Forest Hill",
    "addressRegion": "VIC",
    "postalCode": "3131",
    "addressCountry": "AU"
  },
  "areaServed": [
    {"@type":"AdministrativeArea","name":"Melbourne's Eastern Suburbs"},
    {"@type":"City","name":"Forest Hill"},{"@type":"City","name":"Box Hill"},{"@type":"City","name":"Blackburn"},{"@type":"City","name":"Mitcham"},{"@type":"City","name":"Ringwood"},{"@type":"City","name":"Vermont"},
    {"@type":"City","name":"Nunawading"},{"@type":"City","name":"Burwood"},{"@type":"City","name":"Burwood East"},{"@type":"City","name":"Glen Waverley"},{"@type":"City","name":"Mount Waverley"},{"@type":"City","name":"Wheelers Hill"},
    {"@type":"City","name":"Camberwell"},{"@type":"City","name":"Hawthorn"},{"@type":"City","name":"Kew"},{"@type":"City","name":"Balwyn"},{"@type":"City","name":"Surrey Hills"},{"@type":"City","name":"Canterbury"},
    {"@type":"City","name":"Doncaster"},{"@type":"City","name":"Templestowe"},{"@type":"City","name":"Bulleen"},{"@type":"City","name":"Donvale"},{"@type":"City","name":"Park Orchards"},{"@type":"City","name":"Warrandyte"},
    {"@type":"City","name":"Croydon"},{"@type":"City","name":"Bayswater"},{"@type":"City","name":"Boronia"},{"@type":"City","name":"Wantirna"},{"@type":"City","name":"Knoxfield"},{"@type":"City","name":"Rowville"},
    {"@type":"City","name":"Ferntree Gully"},{"@type":"City","name":"Scoresby"},{"@type":"City","name":"Mulgrave"},{"@type":"City","name":"Notting Hill"},{"@type":"City","name":"Clayton"},{"@type":"City","name":"Oakleigh"},
    {"@type":"City","name":"Chadstone"},{"@type":"City","name":"Ashburton"},{"@type":"City","name":"Ashwood"},{"@type":"City","name":"Carnegie"},{"@type":"City","name":"Murrumbeena"},{"@type":"City","name":"Hughesdale"}
  ],
  "knowsAbout": ["plumber near me","emergency plumber","24 hour plumber","blocked drains","burst pipes","gas plumbing","hot water systems","leak detection","drain relining","CCTV drain inspection"],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Plumbing Services",
    "itemListElement": [
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"Blocked Drains"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"Burst Pipes"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"24 Hour Emergency Plumbing"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"Gas Repairs & Installations"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"Hot Water Systems"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"Leak Detection"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"Drain Relining"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"CCTV Drain Inspections"}}
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "120"
  },
  "openingHoursSpecification": [
    {"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":"07:00","closes":"20:00"},
    {"@type":"OpeningHoursSpecification","description":"24/7 Emergency Response","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":"00:00","closes":"23:59"}
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+61489260640",
    "contactType": "emergency",
    "areaServed": "AU",
    "availableLanguage": ["English"]
  }
}`;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "UTF-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: "JO Plumbing Australia" },
      { name: "robots", content: "index, follow" },
      {
        name: "google-site-verification",
        content: "_78PcgL-7f8qQatimqPa9Ek3X_wFMOy3aQUrQ8JSwAA",
      },
      { name: "theme-color", content: "#0b2a55" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://joplumbing.com.au/" },
      { property: "og:site_name", content: "JO Plumbing Australia" },
      { property: "og:locale", content: "en_AU" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:secure_url", content: OG_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "JO Plumbing Australia — licensed 24/7 plumbers across south-east Melbourne",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
      {
        name: "twitter:image:alt",
        content: "JO Plumbing Australia — licensed 24/7 plumbers across south-east Melbourne",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon-48x48.png" },
      { rel: "icon", type: "image/png", sizes: "512x512", href: "/favicon.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
      },
    ],
    scripts: [
      { children: GTM_SNIPPET },
      { src: "https://www.googletagmanager.com/gtag/js?id=G-6MN8ZKY6C3", async: true },
      { children: GA4_SNIPPET },
      { type: "application/ld+json", children: LOCAL_BUSINESS_JSONLD },
      { children: OTTO_SNIPPET },
      {
        id: "sa-dynamic-optimization",
        "data-uuid": "06f7f975-7be9-4f9e-b792-fcc66d1ff161",
        type: "text/javascript",
        src: SA_DYNAMIC_SRC,
      },
      { children: CHAT_WIDGET_SNIPPET },
    ],
  }),
  component: RootComponent,
  errorComponent: RootErrorComponent,
  notFoundComponent: () => <NotFound />,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <RootDocument>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Layout />
        </TooltipProvider>
      </QueryClientProvider>
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WXJ8XWQ6"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="gtm"
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-muted-foreground">An unexpected error occurred. Please try again.</p>
      <div className="flex gap-3">
        <button
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
          onClick={() => {
            reset();
            router.invalidate();
          }}
        >
          Try again
        </button>
        <a className="rounded-md border border-border px-4 py-2" href="/">
          Go home
        </a>
      </div>
    </div>
  );
}
