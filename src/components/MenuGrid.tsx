'use client';

import React from 'react';
import { MenuItemCard } from './MenuItemCard';
import styles from './MenuGrid.module.css';
import { MenuItem, Category } from '@/lib/types';

interface MenuGridProps {
    categories: { category: Category; items: MenuItem[] }[];
}

export const MenuGrid: React.FC<MenuGridProps> = ({ categories }) => {
    return (
        <div className={styles.container}>
            {categories.map(({ category, items }) => (
                <section key={category.id} id={category.id} className={styles.section}>
                    <h2 className={styles.categoryTitle}>{category.name}</h2>
                    <div className={styles.grid}>
                        {items.map((item) => (
                            <MenuItemCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};
