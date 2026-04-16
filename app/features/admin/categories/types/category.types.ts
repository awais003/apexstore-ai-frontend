export interface Category {
    id: number;
    name: string;
    slug: string;
    productCount: number;
    description?: string;
    image?: CategoryImage;
}

export interface CategoryImage {
    path: string;
    url: string;
}

export interface CategoryCreateInput {
    name: string;
    slug: string;
    image: CategoryInputImage;
    description?: string;
}

export interface CategoryUpdateInput {
    name: string;
    image: CategoryInputImage;
    description?: string;
}

export interface CategoryInputImage {
    path: string;
}

export interface CategoryFormData {
    name: string;
    slug: string;
    description: string;
}

export interface CategoryFormImage {
    id: string;
    file?: File;
    url: string;
    path: string;
    status: "uploading" | "success" | "error";
}
