/**
 * The official browser push services the server will send a request to.
 *
 * A push endpoint is a URL supplied by the browser and later POSTed to by the
 * server, so it is restricted to these vendor hosts instead of being treated as
 * an opaque string. Add any new browser push service here before allowing it.
 */
const EXACT_PUSH_HOSTS = new Set(["fcm.googleapis.com"]);

const SUBDOMAIN_PUSH_SUFFIXES = [".push.apple.com", ".notify.windows.com"];

/**
 * web-push parses the endpoint with legacy `url.parse()`, which disagrees with
 * WHATWG `new URL()` on odd host characters. Only accept a raw shape that both
 * parsers read the same way.
 */
const STRICT_ENDPOINT_SHAPE = /^https:\/\/[A-Za-z0-9.-]+(?::443)?(?:[/?]|$)/i;

export function isAllowedPushEndpoint(value: string): boolean {
  if (!STRICT_ENDPOINT_SHAPE.test(value)) return false;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }

  if (url.protocol !== "https:") return false;
  if (url.username !== "" || url.password !== "") return false;
  if (url.port !== "") return false;

  const hostname = url.hostname.toLowerCase();

  if (EXACT_PUSH_HOSTS.has(hostname)) return true;

  // Firefox: the concrete updates host, plus any subdomain under the service.
  if (hostname === "updates.push.services.mozilla.com") return true;
  if (hostname.endsWith(".push.services.mozilla.com")) return true;

  return SUBDOMAIN_PUSH_SUFFIXES.some((suffix) => hostname.endsWith(suffix));
}
