import { NextResponse } from 'next/server';
import { locationsApi } from '@/lib/square';
import cache from '@/lib/cache';
import { logger } from '@/lib/logger';
import { handleApiError } from '@/lib/errors';

export const dynamic = 'force-dynamic';

export async function GET() {
    const startTime = Date.now();
    const path = '/api/locations';

    try {
        const locations = await cache.getOrSet('locations', async () => {
            const response = await locationsApi.list();

            if (!response.locations) {
                return [];
            }

            return response.locations
                .filter((loc) => loc.status === 'ACTIVE')
                .map((loc) => {
                    const addr = loc.address;
                    const addressString = addr
                        ? [addr.addressLine1, addr.addressLine2, addr.locality, addr.administrativeDistrictLevel1, addr.postalCode]
                            .filter(Boolean)
                            .join(', ')
                        : 'No address provided';

                    return {
                        id: loc.id!,
                        name: loc.name || 'Unnamed Location',
                        address: addressString,
                        timezone: loc.timezone || 'UTC',
                        status: 'ACTIVE' as const,
                    };
                });
        });

        const durationMs = Date.now() - startTime;
        logger.info('Locations fetched successfully', { method: 'GET', path, status: 200, durationMs });

        return NextResponse.json(locations);
    } catch (error) {
        const durationMs = Date.now() - startTime;
        logger.error('Failed to fetch locations', { method: 'GET', path, error, durationMs });
        return handleApiError(error);
    }
}
