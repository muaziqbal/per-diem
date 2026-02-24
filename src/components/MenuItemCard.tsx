'use client';

import React, { useState } from 'react';
import styles from './MenuItemCard.module.css';
import { MenuItem } from '@/lib/types';

interface MenuItemCardProps {
    item: MenuItem;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ item }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const { name, description, imageUrl, variations } = item;

    const mainPrice = variations.length > 0 ? variations[0].priceFormatted : '';
    const hasMultipleVariations = variations.length > 1;

    const toggleExpand = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsExpanded(!isExpanded);
    };

    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                {imageUrl ? (
                    <img src={imageUrl} alt={name} className={styles.image} loading="lazy" />
                ) : (
                    <div className={styles.placeholder}>
                        <span className={styles.placeholderIcon}>🍽️</span>
                    </div>
                )}
            </div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.name}>{name}</h3>
                    <span className={styles.price}>{mainPrice}</span>
                </div>

                {description && (
                    <div className={styles.descriptionWrapper}>
                        <p className={`${styles.description} ${isExpanded ? styles.expanded : ''}`}>
                            {description}
                        </p>
                        {description.length > 80 && (
                            <button
                                onClick={toggleExpand}
                                className={styles.expandBtn}
                                aria-expanded={isExpanded}
                                aria-label={isExpanded ? 'Show less description' : 'Show full description'}
                            >
                                {isExpanded ? 'Read less' : 'Read more'}
                            </button>
                        )}
                    </div>
                )}

                {hasMultipleVariations && (
                    <div className={styles.variations}>
                        {variations.map((v, i) => (
                            <span key={v.id} className={styles.variation}>
                                {v.name} {v.priceFormatted}
                                {i < variations.length - 1 && <span className={styles.separator}>·</span>}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
