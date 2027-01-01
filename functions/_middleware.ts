interface PagesMiddlewareContext {
  request: Request;
  next: () => Promise<Response>;
  waitUntil?: (promise: Promise<unknown>) => void;
}

/**
 * Prevent search engines from indexing preview/staging *.pages.dev URLs while
 * leaving canonical production domains (www.creatorfeecalc.com / creatorfeecalc.com)
 * completely untouched.
 */
export async function onRequest(context: PagesMiddlewareContext): Promise<Response> {
  let response: Response;
  try {
    response = await context.next();
  } catch (error) {
    const { reportServer5xx } = await import("./server-error-helper");
    const report = reportServer5xx({ endpoint: "https://obf-matrix-error-monitor.2971661388.workers.dev/v1/error", ingestKey: (globalThis as any).OBF_INGEST_KEY || "", siteSlug: "creatorfeecalc", domain: new URL(context.request.url).hostname }, { route: new URL(context.request.url).pathname, error });
    context.waitUntil?.(report);
    throw error;
  }
  const hostname = new URL(context.request.url).hostname.toLowerCase();

  if (!hostname.endsWith(".pages.dev")) {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");

  const body =
    response.status === 204 || response.status === 304 ? null : response.body;

  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
