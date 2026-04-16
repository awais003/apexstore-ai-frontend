// ─── Shared Domain Types ────────────────────────────────────────────────────

export interface Category {
    id: number;
    name: string;
}

export interface ProductImage {
    id: string;
    file?: File;
    url: string;
    path: string;
    isFeature?: boolean;
    status: "uploading" | "success" | "error";
}

export interface ProductFormData {
    categoryId: string;
    name: string;
    slug: string;
    description: string;
    price: string;
    sku: string;
    quantity: string;
    lowStockThreshold: string;
    tags: string[];
}

export interface AiSuggestions {
    name?: string;
    description?: string;
    tags?: string[];
    category?: Category;
    attributes?: Record<string, unknown>;
    seoMetaTitle?: string;
    slug?: string;
    sku?: string;
}

export interface AvailabilityState {
    sku: { isUnique: boolean; loading: boolean };
    slug: { isUnique: boolean; loading: boolean };
}

// ─── Existing Product Shape (for Edit mode) ─────────────────────────────────

/*export interface ExistingProduct {
    id: number;
    name: string;
    slug: string;
    description: string;
    price: number;
    sku: string;
    stock_quantity: number;
    low_stock_threshold: number;
    is_active: boolean;
    category: Category;
    tags: string[];
    images: Array<{
        url: string;
        path: string;
        is_feature: boolean;
        alt_text: string;
    }>;
}*/

export interface Product {
    id: number;
    name: string;
    sku: string;
    price: number;
    stock_quantity: number;
    is_active: boolean;
    category_id: number;
    images: {
        url: string;
        path?: string;
        is_feature: boolean;
        alt_text?: string;
    }[];

    slug?: string;
    description?: string;
    low_stock_threshold?: number;
    inventory_velocity?: 'low' | 'medium' | 'high';
    ai_score?: number;
    tags?: string[];
    category?: {
        id: number;
        name: string;
    };
}
