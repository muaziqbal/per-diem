'use client';

import React from 'react';
import styles from './CategoryNav.module.css';
import { Category } from '@/lib/types';

interface CategoryNavProps {
    categories: Category[];
    activeId: string;
    onCategoryClick: (id: string) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
    categories,
    activeId,
    onCategoryClick
}) => {
    if (categories.length === 0) return null;

    return (
        <nav className={styles.nav}>
            <div className={styles.scrollContainer}>
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        className={`${styles.tab} ${activeId === cat.id ? styles.active : ''}`}
                        onClick={() => onCategoryClick(cat.id)}
                    >
                        {cat.name}
                        {cat.itemCount > 0 && <span className={styles.badge}>{cat.itemCount}</span>}
                    </button>
                ))}
            </div>
        </nav>
    );
};
