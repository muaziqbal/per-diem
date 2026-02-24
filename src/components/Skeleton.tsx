import React from 'react';
import styles from './Skeleton.module.css';

export const CardSkeleton = () => (
    <div className={styles.cardSkeleton}>
        <div className={styles.imageSkeleton} />
        <div className={styles.contentSkeleton}>
            <div className={styles.titleSkeleton} />
            <div className={styles.textSkeleton} />
            <div className={styles.textSkeletonShort} />
        </div>
    </div>
);

export const TextSkeleton = ({ width = '100%', height = '1rem' }) => (
    <div
        className={styles.shimmer}
        style={{ width, height, borderRadius: 'var(--radius-sm)' }}
    />
);
