import { describe, it, expect, vi, beforeEach } from 'vitest';
import cache from '@/lib/cache';

describe('CacheService', () => {
    beforeEach(() => {
        cache.flush();
    });

    it('should store and retrieve values', async () => {
        const fetcher = vi.fn().mockResolvedValue('test-value');
        const result = await cache.getOrSet('key', fetcher);

        expect(result).toBe('test-value');
        expect(fetcher).toHaveBeenCalledTimes(1);

        const cachedResult = await cache.getOrSet('key', fetcher);
        expect(cachedResult).toBe('test-value');
        expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it('should handle multiple keys separately', async () => {
        const fetcher1 = vi.fn().mockResolvedValue('value1');
        const fetcher2 = vi.fn().mockResolvedValue('value2');

        await cache.getOrSet('key1', fetcher1);
        await cache.getOrSet('key2', fetcher2);

        expect(fetcher1).toHaveBeenCalledTimes(1);
        expect(fetcher2).toHaveBeenCalledTimes(1);
    });
});
