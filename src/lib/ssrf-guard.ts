const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "::1",
  "::",
  "169.254.169.254",
  "metadata.google.internal",
  "instance-data",
]);

export function isDisallowedOrPrivateIP(host: string): boolean {
  const normalized = host.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (!normalized || BLOCKED_HOSTNAMES.has(normalized)) return true;

  if (normalized.endsWith(".local") || normalized.endsWith(".internal")) {
    return true;
  }

  const ipv4Match = normalized.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const o1 = Number.parseInt(ipv4Match[1], 10);
    const o2 = Number.parseInt(ipv4Match[2], 10);
    const o3 = Number.parseInt(ipv4Match[3], 10);
    const o4 = Number.parseInt(ipv4Match[4], 10);

    if ([o1, o2, o3, o4].some((octet) => octet > 255)) return true;
    if (o1 === 0 || o1 === 127) return true;
    if (o1 === 10) return true;
    if (o1 === 172 && o2 >= 16 && o2 <= 31) return true;
    if (o1 === 192 && o2 === 168) return true;
    if (o1 === 169 && o2 === 254) return true;
    if (o1 >= 224) return true;
  }

  return false;
}

export function validateExternalUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return null;
    if (isDisallowedOrPrivateIP(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}
