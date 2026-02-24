'use client';

import { useState, useEffect, useCallback } from 'react';
import { CatalogResponse } from '@/lib/types';

export function useCatalog(locationId: string | null) {
    const [catalog, setCatalog] = useState<CatalogResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCatalog = useCallback(async () => {
        if (!locationId) return;

        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(`/api/catalog?location_id=${locationId}`);
            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Failed to fetch menu');
            }
            const data = await response.json();
            setCatalog(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [locationId]);

    useEffect(() => {
        if (locationId) {
            fetchCatalog();
        } else {
            setCatalog(null);
        }
    }, [locationId, fetchCatalog]);

    return { catalog, isLoading, error, retry: fetchCatalog };
}
