import { CategoryFormData, CategoryFormImage } from "../types/category.types";


export function slugify(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function buildCreatePayload(formData: CategoryFormData, imageData: CategoryFormImage) {
    return {
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        image: {
            path: imageData.path
        }
    };
}

export function buildUpdatePayload(formData: CategoryFormData, imageData: CategoryFormImage) {
    return {
        name: formData.name,
        description: formData.description,
        image: {
            path: imageData.path
        }
    };
}