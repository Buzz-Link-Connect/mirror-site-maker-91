import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
import { getLegacyRedirect } from "./lib/legacyRedirects";

const legacyRedirectMiddleware = createMiddleware().server(async ({ request, next }) => {
  const url = new URL(request.url);
  const target = getLegacyRedirect(url.pathname);
  if (target && target !== url.pathname) {
    // "/search" redirects to "/" and must drop its query string.
    const location = target === "/" ? target : `${target}${url.search}`;
    return new Response(null, { status: 301, headers: { Location: location } }) as never;
  }
  return next();
});

// Equivalent of the generated attachSupabaseAuth, but loads the backend client
// lazily so it isn't shipped in the first-paint bundle on every page.
const attachSupabaseAuthLazy = createMiddleware({ type: "function" }).client(async ({ next }) => {
  const { supabase } = await import("@/integrations/supabase/client");
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
});

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  functionMiddleware: [attachSupabaseAuthLazy],
  requestMiddleware: [legacyRedirectMiddleware, errorMiddleware, csrfMiddleware],
}));
