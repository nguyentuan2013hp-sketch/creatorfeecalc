interface PagesFunctionContext {
  request: Request;
}

const ALLOWED_METHODS = new Set(["GET", "POST", "OPTIONS"]);

const BASE_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Cache-Control": "no-store",
};

/**
 * Stateless cookieless telemetry beacon endpoint (/api/event).
 * Mirrors legacy Nginx behavior: accepts GET/POST/OPTIONS -> 204 No Content,
 * rejects all other HTTP methods with 405 Method Not Allowed.
 */
export async function onRequest(context: PagesFunctionContext): Promise<Response> {
  const method = context.request.method.toUpperCase();

  if (!ALLOWED_METHODS.has(method)) {
    return new Response(null, {
      status: 405,
      headers: {
        ...BASE_HEADERS,
        Allow: "GET, POST, OPTIONS",
      },
    });
  }

  const headers = new Headers(BASE_HEADERS);
  if (method === "OPTIONS") {
    headers.set("Allow", "GET, POST, OPTIONS");
  }

  return new Response(null, {
    status: 204,
    headers,
  });
}
