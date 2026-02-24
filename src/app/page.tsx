'use client';

import React, { useState, useMemo } from 'react';
import { LocationSelector } from '@/components/LocationSelector';
import { CategoryNav } from '@/components/CategoryNav';
import { MenuGrid } from '@/components/MenuGrid';
import { SearchBar } from '@/components/SearchBar';
import { CardSkeleton } from '@/components/Skeleton';
import { ErrorState, EmptyState } from '@/components/Feedback';
import { DarkModeToggle } from '@/components/DarkModeToggle';
import { useLocations } from '@/hooks/useLocations';
import { useCatalog } from '@/hooks/useCatalog';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export default function MenuPage() {
  const [selectedLocationId, setSelectedLocationId] = useLocalStorage('selectedLocation', '');
  const [searchQuery, setSearchQuery] = useState('');

  const {
    locations,
    isLoading: isLoadingLocations,
    error: locationsError,
    retry: retryLocations
  } = useLocations();

  const {
    catalog,
    isLoading: isLoadingCatalog,
    error: catalogError,
    retry: retryCatalog
  } = useCatalog(selectedLocationId);

  // Filter catalog based on search query
  const filteredCatalog = useMemo(() => {
    if (!catalog) return [];
    if (!searchQuery.trim()) return catalog.categories;

    const query = searchQuery.toLowerCase();

    return catalog.categories.map(({ category, items }) => ({
      category,
      items: items.filter(item =>
        item.name.toLowerCase().includes(query) ||
        (item.description && item.description.toLowerCase().includes(query))
      )
    })).filter(cat => cat.items.length > 0);
  }, [catalog, searchQuery]);

  const categories = useMemo(() => {
    return catalog?.categories.map(c => c.category) || [];
  }, [catalog]);

  const handleCategoryClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLocationSelect = (id: string) => {
    setSelectedLocationId(id);
    setSearchQuery(''); // Clear search when switching locations
  };

  if (locationsError) {
    return (
      <div className="container py-12">
        <ErrorState message={locationsError} onRetry={retryLocations} />
      </div>
    );
  }

  return (
    <div className="container py-8">
      <header className="mb-12" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <h1 className="text-4xl" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Per Diem Menu</h1>
          <LocationSelector
            locations={locations}
            selectedId={selectedLocationId}
            onSelect={handleLocationSelect}
            isLoading={isLoadingLocations}
          />
        </div>
        <DarkModeToggle />
      </header>

      {selectedLocationId && (
        <>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          {isLoadingCatalog ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {[1, 2, 3, 4].map(i => <CardSkeleton key={i} />)}
            </div>
          ) : catalogError ? (
            <ErrorState message={catalogError} onRetry={retryCatalog} />
          ) : filteredCatalog.length > 0 ? (
            <>
              {!searchQuery && (
                <CategoryNav
                  categories={categories}
                  activeId="" // Scroll-based active state could be added later
                  onCategoryClick={handleCategoryClick}
                />
              )}
              <MenuGrid categories={filteredCatalog} />
            </>
          ) : (
            <EmptyState message={searchQuery ? `No items matching "${searchQuery}"` : undefined} />
          )}
        </>
      )}

      {!selectedLocationId && !isLoadingLocations && (
        <EmptyState message="Please select a location above to see our menu" />
      )}

      <style jsx>{`
        .py-8 { padding-top: 2rem; padding-bottom: 2rem; }
        .py-12 { padding-top: 3rem; padding-bottom: 3rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-12 { margin-bottom: 3rem; }
        .text-4xl { font-family: var(--font-display); }
      `}</style>
    </div>
  );
}
