const EXTERNAL_PROTOCOLS = new Set(['http:', 'https:']);
const LINK_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);

export function safeMediaUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  const firstValue = value.split(';')[0]?.trim();
  if (!firstValue) return null;
  if (firstValue.startsWith('/') || firstValue.startsWith('img/')) return firstValue;

  try {
    const parsed = new URL(firstValue);
    return EXTERNAL_PROTOCOLS.has(parsed.protocol) ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function safeLinkUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return trimmed;

  try {
    const parsed = new URL(trimmed);
    return LINK_PROTOCOLS.has(parsed.protocol) ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function isExternalLink(value: string): boolean {
  return /^https?:\/\//i.test(value);
}
