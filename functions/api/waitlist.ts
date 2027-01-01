interface PagesFunctionContext {
  request: Request;
}

const MAX_BODY_BYTES = 4096;

const BASE_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Cache-Control": "no-store",
};

/**
 * Stateless Pro Report Waitlist endpoint (/api/waitlist).
 * Mirrors legacy Nginx behavior: accepts POST/OPTIONS (body <= 4KB) -> 204 No Content,
 * returns 413 when payload exceeds 4KB, and 405 for unsupported HTTP methods.
 */
export async function onRequest(context: PagesFunctionContext): Promise<Response> {
  const method = context.request.method.toUpperCase();

  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        ...BASE_HEADERS,
        Allow: "POST, OPTIONS",
      },
    });
  }

  if (method !== "POST") {
    return new Response(null, {
      status: 405,
      headers: {
        ...BASE_HEADERS,
        Allow: "POST, OPTIONS",
      },
    });
  }

  const contentLengthHeader = context.request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return new Response(null, {
        status: 413,
        headers: BASE_HEADERS,
      });
    }
  }

  if (context.request.body) {
    const reader = context.request.body.getReader();
    let totalBytes = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        totalBytes += value.byteLength;
        if (totalBytes > MAX_BODY_BYTES) {
          await reader.cancel();
          return new Response(null, {
            status: 413,
            headers: BASE_HEADERS,
          });
        }
      }
    } finally {
      reader.releaseLock();
    }
  }

  return new Response(null, {
    status: 204,
    headers: BASE_HEADERS,
  });
}
