'use client';

import React from 'react';
import styles from './SearchBar.module.css';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.container}>
                <span className={styles.searchIcon}>🔍</span>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="Search menu items..."
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                />
                {value && (
                    <button
                        className={styles.clearBtn}
                        onClick={() => onChange('')}
                        aria-label="Clear search"
                    >
                        ✕
                    </button>
                )}
            </div>
        </div>
    );
};
