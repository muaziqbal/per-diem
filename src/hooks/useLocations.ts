'use client';

import { useState, useEffect, useCallback } from 'react';
import { Location } from '@/lib/types';

export function useLocations() {
    const [locations, setLocations] = useState<Location[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchLocations = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/locations');
            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Failed to fetch locations');
            }
            const data = await response.json();
            setLocations(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLocations();
    }, [fetchLocations]);

    return { locations, isLoading, error, retry: fetchLocations };
}
