/**
 * Lightweight server-side 5xx error reporter for Cloudflare Pages Functions / Next.js Route Handlers.
 * Never blocks user responses when invoked inside waitUntil() or fire-and-forget.
 */
export interface ServerErrorReportConfig {
  endpoint: string;
  ingestKey: string;
  siteSlug: string;
  domain: string;
}

export interface ServerErrorPayload {
  route: string;
  error: unknown;
  severity?: 'P0' | 'P1' | 'P2';
  context?: string;
}

function stripPii(raw: string, maxLen: number): string {
  return raw
    .replace(/(https?:\/\/[^\s?#"'<>]+)[?#][^\s"'<>]*/gi, '$1')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]')
    .replace(/Bearer\s+[A-Za-z0-9._~+/=-]{8,}/gi, 'Bearer [redacted]')
    .slice(0, maxLen);
}

export async function reportServer5xx(
  config: ServerErrorReportConfig,
  payload: ServerErrorPayload,
): Promise<boolean> {
  if (!config.endpoint || !config.ingestKey) return false;
  const err = payload.error;
  const name = err instanceof Error ? err.name : 'Server5xxError';
  const message =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
        ? err
        : 'Unhandled server error';
  const stack = err instanceof Error && err.stack ? err.stack : payload.context || '';

  const body = JSON.stringify({
    site: config.siteSlug,
    domain: config.domain,
    source: 'server_5xx',
    severity: payload.severity || 'P0',
    route: (payload.route || '/').split('?')[0].split('#')[0].slice(0, 160),
    error_name: stripPii(name, 80),
    message: stripPii(message, 360),
    stack: stripPii(stack, 1200),
    v: '1.0.0-server',
  });

  try {
    const resp = await fetch(config.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-OBF-Ingest-Key': config.ingestKey,
      },
      body: body.slice(0, 4000),
    });
    return resp.status === 204 || resp.ok;
  } catch {
    return false;
  }
}
