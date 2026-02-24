import NodeCache from 'node-cache';

const DEFAULT_TTL = 300;

class CacheService {
    private cache: NodeCache;

    constructor(ttlSeconds: number = DEFAULT_TTL) {
        this.cache = new NodeCache({
            stdTTL: ttlSeconds,
            checkperiod: ttlSeconds * 0.2, 
        });
    }

    async getOrSet<T>(key: string, fetcher: () => Promise<T>, ttl: number = DEFAULT_TTL): Promise<T> {
        const cachedValue = this.cache.get<T>(key);
        if (cachedValue !== undefined) {
            return cachedValue;
        }

        const value = await fetcher();
        this.cache.set(key, value, ttl);
        return value;
    }

    del(key: string) {
        this.cache.del(key);
    }

    flush() {
        this.cache.flushAll();
    }
}

const cache = new CacheService();
export default cache;
