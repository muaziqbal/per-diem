import { catalogApi } from './square';
import { CatalogResponse, MenuItem, Category, Variation } from './types';


export async function getCatalogData(locationId: string): Promise<CatalogResponse> {
    const categoryMap = new Map<string, { id: string; name: string; items: MenuItem[] }>();

    let cursor: string | undefined = undefined;
    let hasItems = false;

    do {
        const response: any = await catalogApi.search({
            cursor,
            objectTypes: ['ITEM'],
            includeRelatedObjects: true,
        });
        const objects = response.objects || [];
        const relatedObjects = response.relatedObjects || [];

        const relatedMap = new Map<string, any>();
        relatedObjects.forEach((obj: any) => {
            relatedMap.set(obj.id, obj);
        });

        for (const item of objects) {
            if (item.type !== 'ITEM') continue;

            const isPresent =
                item.presentAtAllLocations ||
                (item.presentAtLocationIds && item.presentAtLocationIds.includes(locationId));

            if (!isPresent) continue;

            hasItems = true;
            const itemData = item.itemData;
            if (!itemData) continue;

            const categoryObj = itemData.categoryId ? relatedMap.get(itemData.categoryId) : null;
            const categoryName = categoryObj?.categoryData?.name || 'Uncategorized';
            const categoryId = itemData.categoryId || 'uncategorized';

            const imageId = itemData.imageIds?.[0];
            const imageObj = imageId ? relatedMap.get(imageId) : null;
            const imageUrl = imageObj?.imageData?.url || null;

            const variations: Variation[] = (itemData.variations || []).map((v: any) => {
                const vData = v.itemVariationData;
                const amount = vData?.priceMoney?.amount ? Number(vData.priceMoney.amount) : 0;
                return {
                    id: v.id,
                    name: vData?.name || 'Standard',
                    priceCents: amount,
                    priceFormatted: new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: vData?.priceMoney?.currency || 'USD',
                    }).format(amount / 100),
                };
            });

            const menuItem: MenuItem = {
                id: item.id,
                name: itemData.name || 'Unnamed Item',
                description: itemData.description || null,
                category: categoryName,
                categoryId: categoryId,
                imageUrl: imageUrl,
                variations: variations,
            };

            if (!categoryMap.has(categoryId)) {
                categoryMap.set(categoryId, {
                    id: categoryId,
                    name: categoryName,
                    items: [],
                });
            }
            categoryMap.get(categoryId)!.items.push(menuItem);
        }

        cursor = response.cursor;
    } while (cursor);

    if (!hasItems) {
        console.warn(`[Square Catalog] No items found for location ${locationId}. Providing mock data for demonstration.`);
        return getMockCatalogData();
    }

    const result: CatalogResponse = {
        categories: Array.from(categoryMap.values()).map((cat) => ({
            category: {
                id: cat.id,
                name: cat.name,
                itemCount: cat.items.length,
            },
            items: cat.items,
        })),
    };

    return result;
}


function getMockCatalogData(): CatalogResponse {
    const mockCategories = [
        {
            category: { id: 'cat_starters', name: 'Starters', itemCount: 3 },
            items: [
                {
                    id: 'item_1',
                    name: 'Truffle Mac & Cheese Bites',
                    description: 'Crispy fried mac and cheese with a hunt of white truffle oil and parmesan crust.',
                    category: 'Starters',
                    categoryId: 'cat_starters',
                    imageUrl: null,
                    variations: [{ id: 'var_1', name: 'Regular', priceCents: 1200, priceFormatted: '$12.00' }]
                },
                {
                    id: 'item_2',
                    name: 'Calamari Fritti',
                    description: 'Tender squid rings, lightly floured and seasoned,served with spicy marinara.',
                    category: 'Starters',
                    categoryId: 'cat_starters',
                    imageUrl: null,
                    variations: [{ id: 'var_2', name: 'Regular', priceCents: 1550, priceFormatted: '$15.50' }]
                },
                {
                    id: 'item_3',
                    name: 'Artisan Bread Basket',
                    description: 'A selection of sourdough, focaccia, and rye, served with salted cultured butter.',
                    category: 'Starters',
                    categoryId: 'cat_starters',
                    imageUrl: null,
                    variations: [{ id: 'var_3', name: 'Regular', priceCents: 800, priceFormatted: '$8.00' }]
                }
            ]
        },
        {
            category: { id: 'cat_mains', name: 'Mains', itemCount: 3 },
            items: [
                {
                    id: 'item_4',
                    name: 'Pan-Seared Salmon',
                    description: 'Atlantic salmon with roasted seasonal vegetables and a lemon cream sauce.',
                    category: 'Mains',
                    categoryId: 'cat_mains',
                    imageUrl: null,
                    variations: [{ id: 'var_4', name: 'Regular', priceCents: 2800, priceFormatted: '$28.00' }]
                },
                {
                    id: 'item_5',
                    name: 'Wagyu Beef Burger',
                    description: 'Premium beef patty, caramelized onions, gruyère cheese on a brioche bun.',
                    category: 'Mains',
                    categoryId: 'cat_mains',
                    imageUrl: null,
                    variations: [
                        { id: 'var_5a', name: 'Single', priceCents: 2200, priceFormatted: '$22.00' },
                        { id: 'var_5b', name: 'Double Stack', priceCents: 2900, priceFormatted: '$29.00' }
                    ]
                },
                {
                    id: 'item_6',
                    name: 'Wild Mushroom Risotto',
                    description: 'Creamy Arborio rice with porcini, shiitake, and oyster mushrooms, finished with truffle oil.',
                    category: 'Mains',
                    categoryId: 'cat_mains',
                    imageUrl: null,
                    variations: [{ id: 'var_6', name: 'Regular', priceCents: 2100, priceFormatted: '$21.00' }]
                }
            ]
        },
        {
            category: { id: 'cat_drinks', name: 'Beverages', itemCount: 2 },
            items: [
                {
                    id: 'item_7',
                    name: 'Artisanal Lemonade',
                    description: 'Freshly squeezed lemons with a hint of mint and agave.',
                    category: 'Beverages',
                    categoryId: 'cat_drinks',
                    imageUrl: null,
                    variations: [
                        { id: 'var_7a', name: 'Glass', priceCents: 550, priceFormatted: '$5.50' },
                        { id: 'var_7b', name: 'Pitcher', priceCents: 1800, priceFormatted: '$18.00' }
                    ]
                },
                {
                    id: 'item_8',
                    name: 'Espresso Martini',
                    description: 'Premium vodka, fresh espresso, and coffee liqueur.',
                    category: 'Beverages',
                    categoryId: 'cat_drinks',
                    imageUrl: null,
                    variations: [{ id: 'var_8', name: 'Regular', priceCents: 1400, priceFormatted: '$14.00' }]
                }
            ]
        }
    ];

    return { categories: mockCategories };
}
