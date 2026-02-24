import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GET } from '@/app/api/locations/route';
import { locationsApi } from '@/lib/square';
import cache from '@/lib/cache';

vi.mock('@/lib/square', () => ({
    locationsApi: {
        list: vi.fn(),
    },
}));

describe('GET /api/locations', () => {
    beforeEach(() => {
        cache.flush();
        vi.clearAllMocks();
    });

    it('filters active locations and formats address', async () => {
        const mockSquareResponse = {
            locations: [
                {
                    id: 'loc-1',
                    name: 'Active Shop',
                    status: 'ACTIVE',
                    address: {
                        addressLine1: '123 Main St',
                        locality: 'City',
                    },
                },
                {
                    id: 'loc-2',
                    name: 'Inactive Shop',
                    status: 'INACTIVE',
                },
            ],
        };

        (locationsApi.list as any).mockResolvedValue(mockSquareResponse);

        const response = await GET();
        const data = await response.json();

        expect(response.status).toBe(200);
        expect(data).toHaveLength(1);
        expect(data[0].name).toBe('Active Shop');
        expect(data[0].address).toBe('123 Main St, City');
    });

    it('handles empty response gracefully', async () => {
        (locationsApi.list as any).mockResolvedValue({ locations: [] });

        const response = await GET();
        const data = await response.json();

        expect(data).toEqual([]);
    });
});
