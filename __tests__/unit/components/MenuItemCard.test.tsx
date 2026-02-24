import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MenuItemCard } from '@/components/MenuItemCard';
import { MenuItem } from '@/lib/types';

const mockItem: MenuItem = {
    id: 'item-1',
    name: 'Test Burger',
    description: 'A delicious test burger with long description to test truncation functionality and read more button.',
    category: 'Burgers',
    categoryId: 'cat-1',
    imageUrl: 'https://example.com/burger.jpg',
    variations: [
        { id: 'v1', name: 'Regular', priceCents: 1000, priceFormatted: '$10.00' },
        { id: 'v2', name: 'Large', priceCents: 1200, priceFormatted: '$12.00' },
    ],
};

describe('MenuItemCard', () => {
    it('renders item details correctly', () => {
        render(<MenuItemCard item={mockItem} />);

        expect(screen.getByText('Test Burger')).toBeInTheDocument();
        expect(screen.getByText('$10.00')).toBeInTheDocument();
        expect(screen.getByText(/A delicious test burger/)).toBeInTheDocument();
    });

    it('toggles description expansion', () => {
        render(<MenuItemCard item={mockItem} />);

        const expandBtn = screen.getByText('Read more');
        fireEvent.click(expandBtn);

        expect(screen.getByText('Read less')).toBeInTheDocument();
    });

    it('renders multiple variations', () => {
        render(<MenuItemCard item={mockItem} />);

        expect(screen.getByText('Regular $10.00')).toBeInTheDocument();
        expect(screen.getByText('Large $12.00')).toBeInTheDocument();
    });
});
