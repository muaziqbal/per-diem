export interface Location {
  id: string;
  name: string;
  address: string;
  timezone: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface Variation {
  id: string;
  name: string;
  priceCents: number;
  priceFormatted: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  category: string;
  categoryId: string;
  imageUrl: string | null;
  variations: Variation[];
}

export interface Category {
  id: string;
  name: string;
  itemCount: number;
}

export interface CatalogResponse {
  categories: {
    category: Category;
    items: MenuItem[];
  }[];
}

export interface ApiError {
  error: string;
  message: string;
  statusCode: number;
}
