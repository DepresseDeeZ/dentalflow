/**
 * Short-TTL server-side cache + O(1) lookup indexes.
 * Eliminates repeated Notion API calls (N+1) and repeated array scans.
 */

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const DEFAULT_TTL_MS = 15_000;

export function getCached<T>(key: string): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

export function setCached<T>(key: string, value: T, ttlMs = DEFAULT_TTL_MS): void {
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
}

export function invalidateCache(prefix?: string): void {
  if (!prefix) {
    cache.clear();
    return;
  }
  for (const k of cache.keys()) {
    if (k.startsWith(prefix)) cache.delete(k);
  }
}

export interface InquiryIndexes {
  byId: Map<string, number>;
  byDedupeKey: Set<string>;
  typeCounts: Record<string, number>;
  urgencyCounts: Record<string, number>;
  statusCounts: Record<string, number>;
}

export function buildInquiryIndexes<
  T extends { id: string; dedupeKey: string; type: string; urgency: string; status: string }
>(items: T[]): InquiryIndexes {
  const byId = new Map<string, number>();
  const byDedupeKey = new Set<string>();
  const typeCounts: Record<string, number> = { customer: 0, applicant: 0, spam: 0, other: 0 };
  const urgencyCounts: Record<string, number> = { high: 0, medium: 0, low: 0 };
  const statusCounts: Record<string, number> = {
    New: 0,
    "Needs review": 0,
    Approved: 0,
    Error: 0,
  };

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    byId.set(it.id, i);
    if (it.dedupeKey) byDedupeKey.add(it.dedupeKey);
    typeCounts[it.type] = (typeCounts[it.type] ?? 0) + 1;
    urgencyCounts[it.urgency] = (urgencyCounts[it.urgency] ?? 0) + 1;
    statusCounts[it.status] = (statusCounts[it.status] ?? 0) + 1;
  }

  return { byId, byDedupeKey, typeCounts, urgencyCounts, statusCounts };
}
