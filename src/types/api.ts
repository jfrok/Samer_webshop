export interface Product {
    id: number;
    name: string;
    description: string;
    brand?: string;
    base_price: number;
    images: string[];
    slug: string;
    category: {
        id: number;
        name: string;
        slug: string;
    };
    variants: Variant[];
}

export interface Variant {
    id: number;
    size: string;
    color: string;
    price: number;
    stock: number;
    sku: string;
}

export interface CategoryTree {
    id: number;
    name: string;
    slug: string;
    description?: string;
    children: CategoryTree[];
}

export interface PaginatedProducts {
    data: Product[];
    current_page: number;
    last_page: number;
    // Add more pagination fields as needed
}