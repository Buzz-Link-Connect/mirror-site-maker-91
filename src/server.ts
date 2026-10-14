import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { getLegacyRedirect } from "./lib/legacyRedirects";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// The root route's head() is static, so the not-found page would otherwise
// ship the homepage title and "index, follow" robots meta. Rewrite the head
// of any 404 HTML response so crawlers see the correct signals.
async function fixNotFoundHead(response: Response): Promise<Response> {
  if (response.status !== 404) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) return response;

  let html = await response.text();
  html = html
    .replace(/<title>[^<]*<\/title>/, "<title>Page not found | J.O. Plumbing</title>")
    .replace(
      /<meta name="robots" content="[^"]*" ?\/?>/,
      '<meta name="robots" content="noindex, follow" />',
    )
    .replace(/<link rel="canonical"[^>]*>/, "");

  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(html, { status: 404, statusText: response.statusText, headers });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    // Permanent (301) redirects for old-site URLs and trailing slashes,
    // handled before the router (which would otherwise answer with a 307).
    const url = new URL(request.url);
    const target = getLegacyRedirect(url.pathname);
    if (target && target !== url.pathname) {
      // "/search" redirects to "/" and must drop its query string.
      const location = target === "/" ? target : `${target}${url.search}`;
      return new Response(null, { status: 301, headers: { Location: location } });
    }
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await fixNotFoundHead(await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
