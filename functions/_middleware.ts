interface PagesMiddlewareContext {
  request: Request;
  next: () => Promise<Response>;
}

/**
 * Prevent search engines from indexing preview/staging *.pages.dev URLs while
 * leaving canonical production domains (www.creatorfeecalc.com / creatorfeecalc.com)
 * completely untouched.
 */
export async function onRequest(context: PagesMiddlewareContext): Promise<Response> {
  const response = await context.next();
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
