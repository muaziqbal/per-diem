'use client';

import React from 'react';
import styles from './LocationSelector.module.css';
import { Location } from '@/lib/types';

interface LocationSelectorProps {
    locations: Location[];
    selectedId: string;
    onSelect: (id: string) => void;
    isLoading: boolean;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
    locations,
    selectedId,
    onSelect,
    isLoading
}) => {
    return (
        <div className={styles.wrapper}>
            <label htmlFor="location-select" className={styles.label}>
                Dining at
            </label>
            <div className={styles.selectContainer}>
                {isLoading ? (
                    <div className={styles.skeleton} />
                ) : (
                    <select
                        id="location-select"
                        className={styles.select}
                        value={selectedId}
                        onChange={(e) => onSelect(e.target.value)}
                    >
                        <option value="" disabled>Select a location</option>
                        {locations.map((loc) => (
                            <option key={loc.id} value={loc.id}>
                                {loc.name}
                            </option>
                        ))}
                    </select>
                )}
                <div className={styles.address}>
                    {locations.find(l => l.id === selectedId)?.address || 'Choose a location to see the menu'}
                </div>
            </div>
        </div>
    );
};
