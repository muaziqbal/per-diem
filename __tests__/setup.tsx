import '@testing-library/jest-dom';
import { vi } from 'vitest';

vi.mock('next/image', () => ({
    __esModule: true,
    default: (props: any) => <img { ...props } />,
}));
