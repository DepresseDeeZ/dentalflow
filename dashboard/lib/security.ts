/**
 * Security utilities: input sanitization, strict validation, SSRF-safe URL checks,
 * and prompt-injection pattern detection.
 * Zero external dependencies.
 */

const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

const PROMPT_INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/i,
  /ignorier(e|en)\s+(alle\s+)?(vorherigen|bisherigen)\s+anweisungen/i,
  /\bsystem\s*:\s*/i,
  /reveal\s+(the\s+)?(system\s+prompt|api\s*key|secret|password)/i,
  /gib\s+alle\s+patientendaten/i,
  /override\s+(status|role|classification)/i,
];

export function stripUnsafeText(input: unknown, maxLen: number): string {
  return String(input ?? "")
    .replace(CONTROL_CHARS_RE, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLen);
}

/** Escape HTML metacharacters before storing/rendering untrusted plain text. */
export function neutralizeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email);
}

export function detectPromptInjection(text: string): boolean {
  return PROMPT_INJECTION_PATTERNS.some((re) => re.test(text));
}

/**
 * Pure-JS SSRF-safe URL validator (no reliance on global URL edge-cases).
 * Allows public http:// and https:// URLs only; blocks credentials, localhost,
 * private/loopback/link-local IPv4 and private IPv6 ranges.
 */
export function validateSafePublicUrl(raw: string): { safe: boolean; reason?: string } {
  const value = stripUnsafeText(raw, 500);
  if (!value) return { safe: false, reason: "Empty URL" };

  // Block embedded credentials (e.g. https://user:pass@host)
  if (/^https?:\/\/[^/]*@/i.test(value)) {
    return { safe: false, reason: "Embedded credentials in URL are forbidden" };
  }

  const m = value.match(/^(https?):\/\/(\[[^\]]+\]|[^/:?#]+)(?::\d+)?([/?#].*)?$/i);
  if (!m) {
    return { safe: false, reason: "Only valid http:// or https:// URLs are allowed" };
  }

  const hostname = m[2].toLowerCase();
  const blockedHosts = new Set(["localhost", "0.0.0.0", "::1", "[::1]"]);
  if (
    blockedHosts.has(hostname) ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    hostname.endsWith(".localhost")
  ) {
    return { safe: false, reason: "Blocked internal hostname (SSRF protection)" };
  }

  const ipv4 = hostname.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const a = Number(ipv4[1]);
    const b = Number(ipv4[2]);
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return { safe: false, reason: "Blocked private/loopback IPv4 target (SSRF protection)" };
    }
  }

  if (
    hostname.startsWith("[fc") ||
    hostname.startsWith("[fd") ||
    hostname.startsWith("[fe80:")
  ) {
    return { safe: false, reason: "Blocked private IPv6 target (SSRF protection)" };
  }

  return { safe: true };
}

/** Deterministic pure-JS dual 32-bit FNV-1a hash for idempotent dedupe keys. */
export function computeDedupeKey(email: string, message: string): string {
  const normalized = `${email.toLowerCase().trim()}|${message.toLowerCase().replace(/\s+/g, " ").trim()}`;
  const fnv1a = (str: string, seed: number): string => {
    let h = seed >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  };
  return `df_${fnv1a(normalized, 0x811c9dc5)}${fnv1a(normalized, 0x050c5d1f)}`;
}
