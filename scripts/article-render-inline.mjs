// Inline Markdown renderer for article text. Produces escaped HTML only.
// No dependencies; no raw HTML input is passed through.

const ALLOWED_HOSTS = new Set([
  'sjovtdansk.dk',
  'ordnet.dk',
  'ro.dsn.dk',
  'dsn.dk',
  'sproget.dk',
  'dictionary.cambridge.org',
  'www.coe.int',
]);

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

// Returns a validated https URL string for an allowed host, or null.
function validateUrl(raw) {
  if (typeof raw !== 'string') return null;
  if (/[\s\x00-\x1f\x7f<>"'`\\]/.test(raw)) return null;
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;
  if (url.username || url.password) return null;
  if (!ALLOWED_HOSTS.has(url.hostname)) return null;
  if (url.port) return null;
  return url.href;
}

// Returned href from linkTransform: safe relative path or an allowed https URL.
function isSafeReturnedHref(href) {
  if (typeof href !== 'string' || href.length === 0) return false;
  if (/[\s\x00-\x1f\x7f<>"'`\\]/.test(href)) return false;
  const scheme = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(href);
  if (scheme) {
    if (scheme[1].toLowerCase() !== 'https') return false; // rejects javascript:, data:, vbscript:, http:, etc.
    return validateUrl(href) !== null;
  }
  // Relative path: must start with a single "/" and not be protocol-relative.
  return /^\/(?!\/)[^:]*$/.test(href) || /^[A-Za-z0-9._~\-\/?#=&%]+$/.test(href) && !href.startsWith('//');
}

const LINK_RE = /^\[([^\[\]]+)\]\((https?:\/\/[^()\s]+|[^()\s]+)\)/;

export function renderInline(markdown, linkTransform) {
  const src = String(markdown ?? '');
  let out = '';
  let i = 0;

  while (i < src.length) {
    const rest = src.slice(i);

    // Link: [label](url)
    if (rest[0] === '[') {
      const m = LINK_RE.exec(rest);
      if (m) {
        const label = m[1];
        const validated = validateUrl(m[2]);
        if (validated) {
          let href = validated;
          if (typeof linkTransform === 'function') {
            const transformed = linkTransform(validated);
            if (isSafeReturnedHref(transformed)) {
              href = transformed;
            } else {
              href = null;
            }
          }
          if (href) {
            out += `<a href="${escapeHtml(href)}" rel="noopener noreferrer">${renderInline(label, null)}</a>`;
            i += m[0].length;
            continue;
          }
        }
      }
      // Malformed or unsafe link: emit the bracket as escaped text.
      out += escapeHtml('[');
      i += 1;
      continue;
    }

    // Bold: **text**
    if (rest.startsWith('**')) {
      const end = rest.indexOf('**', 2);
      if (end > 2) {
        out += `<strong>${renderInline(rest.slice(2, end), linkTransform)}</strong>`;
        i += end + 2;
        continue;
      }
    }

    // Italic: *text*
    if (rest[0] === '*') {
      const end = rest.indexOf('*', 1);
      if (end > 1) {
        out += `<em>${renderInline(rest.slice(1, end), linkTransform)}</em>`;
        i += end + 1;
        continue;
      }
    }

    out += escapeHtml(rest[0]);
    i += 1;
  }

  return out;
}
