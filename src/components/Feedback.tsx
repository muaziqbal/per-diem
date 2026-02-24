'use client';

import React from 'react';
import styles from './Feedback.module.css';

interface ErrorStateProps {
    message: string;
    onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => (
    <div className={styles.container}>
        <div className={styles.icon}>⚠️</div>
        <h3 className={styles.title}>Something went wrong</h3>
        <p className={styles.message}>{message}</p>
        <button onClick={onRetry} className={styles.retryBtn}>
            Try Again
        </button>
    </div>
);

export const EmptyState: React.FC<{ message?: string }> = ({
    message = "No items found for this location"
}) => (
    <div className={styles.container}>
        <div className={styles.icon}>🍽️</div>
        <h3 className={styles.title}>Menu not available</h3>
        <p className={styles.message}>{message}</p>
    </div>
);
