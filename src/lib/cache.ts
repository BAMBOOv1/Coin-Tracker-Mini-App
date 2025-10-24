interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresIn: number;
}

class SimpleCache {
  private readonly cache = new Map<string, CacheEntry<any>>();
  private readonly inFlight = new Map<string, Promise<any>>();
  private hitCount = 0;
  private missCount = 0;

  set<T>(key: string, data: T, expiresInMs: number = 60000): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      expiresIn: expiresInMs,
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);

    if (!entry) {
      this.missCount++;
      return null;
    }

    const now = Date.now();
    const age = now - entry.timestamp;
    const isExpired = age > entry.expiresIn;

    if (isExpired) {
      this.cache.delete(key);
      return null;
    }

    this.hitCount++;
    return entry.data as T;
  }

  has(key: string): boolean {
    const entry = this.cache.get(key);

    if (!entry) {
      return false;
    }

    const now = Date.now();
    const isExpired = now - entry.timestamp > entry.expiresIn;

    if (isExpired) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  clear(): void {
    this.cache.clear();
  }

  getStats(): { size: number; keys: string[] } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys()),
    };
  }

  getMetrics() {
    const keys = Array.from(this.cache.keys());
    const pages: Array<{
      key: string;
      page?: number;
      perPage?: number;
      itemCount?: number | null;
    }> = keys.map((k) => {
      const entry = this.cache.get(k);
      let itemCount: number | null = null;
      try {
        const data = entry?.data;
        if (Array.isArray(data)) itemCount = data.length;
      } catch {
        itemCount = null;
      }

      const re = /^markets_(\d+)_(\d+)$/;
      const m = re.exec(k);
      if (m) {
        return {
          key: k,
          page: Number(m[1]),
          perPage: Number(m[2]),
          itemCount,
        };
      }

      return { key: k, itemCount };
    });

    return {
      size: this.cache.size,
      keys,
      pages,
      hits: this.hitCount,
      misses: this.missCount,
      inFlight: Array.from(this.inFlight.keys()),
    };
  }

  async fetchWithCoalescing<T>(
    key: string,
    fetcher: () => Promise<T>,
    ttlMs: number
  ): Promise<T> {
    const cached = this.get<T>(key);
    if (cached) return cached;

    const existing = this.inFlight.get(key);
    if (existing) {
      return existing as Promise<T>;
    }

    const p = (async () => {
      try {
        const result = await fetcher();
        this.set(key, result, ttlMs);
        return result;
      } finally {
        this.inFlight.delete(key);
      }
    })();

    this.inFlight.set(key, p);
    return p;
  }
}

declare global {
  var globalApiCache: SimpleCache | undefined;
}

export const apiCache = globalThis.globalApiCache ?? new SimpleCache();
globalThis.globalApiCache = apiCache;

export const CACHE_DURATION = {
  MARKETS: 60000,
  COIN_DETAIL: 120000,
  TICKERS: 60000,
  HISTORY: 300000,
} as const;
