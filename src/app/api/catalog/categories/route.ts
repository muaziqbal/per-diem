import { NextRequest, NextResponse } from 'next/server';
import cache from '@/lib/cache';
import { logger } from '@/lib/logger';
import { handleApiError } from '@/lib/errors';
import { getCatalogData } from '@/lib/catalog';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
    const startTime = Date.now();
    const { searchParams } = new URL(request.url);
    const locationId = searchParams.get('location_id');

    if (!locationId) {
        return NextResponse.json({ error: 'MISSING_LOCATION_ID', message: 'location_id is required' }, { status: 400 });
    }

    const path = `/api/catalog/categories?location_id=${locationId}`;

    try {
        const categories = await cache.getOrSet(`categories:${locationId}`, async () => {
            const catalog = await getCatalogData(locationId);
            return catalog.categories.map(c => c.category);
        });

        const durationMs = Date.now() - startTime;
        logger.info('Categories fetched successfully', { method: 'GET', path, status: 200, durationMs });

        return NextResponse.json(categories);
    } catch (error) {
        const durationMs = Date.now() - startTime;
        logger.error('Failed to fetch categories', { method: 'GET', path, error, durationMs });
        return handleApiError(error);
    }
}
