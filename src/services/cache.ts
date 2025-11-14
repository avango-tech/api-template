const cache = new Map<string, any>();
export function getCached(key: string) {
  return cache.get(key);
}

export function setCached(key: string, value: any, ttlMs = 60000) {
  cache.set(key, value);
  setTimeout(() => cache.delete(key), ttlMs);
}
