import type { ProductFormData, ProductImage, AvailabilityState } from "../types/product.types";

// ─── String Helpers ──────────────────────────────────────────────────────────

export function slugify(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

// ─── Form Validation ─────────────────────────────────────────────────────────

export function validateProductForm(
    formData: ProductFormData,
    images: ProductImage[],
    availability: AvailabilityState,
): Record<string, string> {
    const errors: Record<string, string> = {};

    const price = parseFloat(formData.price);
    const quantity = parseInt(formData.quantity);
    const lowStockThreshold = parseInt(formData.lowStockThreshold);

    if (images.length < 1) errors.images = "At least 1 image is required";
    if (!formData.name) errors.name = "Product name is required";
    if (!formData.categoryId) errors.category = "Please select a category";
    if (!formData.description) errors.description = "Description is required";
    if (isNaN(price) || price <= 0) errors.price = "Price must be greater than 0";
    if (!formData.sku) errors.sku = "SKU is required for inventory tracking";
    if (isNaN(quantity)) errors.quantity = "Product stock is required";
    if (isNaN(lowStockThreshold))
        errors.lowStockThreshold = "Minimum stock is required for alerts";

    if (!availability.sku.isUnique) errors.sku = "This SKU is already in use";
    if (!availability.slug.isUnique) errors.slug = "This URL handle is already taken";

    return errors;
}

// ─── Payload Builder ─────────────────────────────────────────────────────────

export function buildCreatePayload(
    formData: ProductFormData,
    images: ProductImage[],
) {
    const processedImages = images
        .filter((img) => img.status === "success")
        .map((img, index) => ({
            path: img.path,
            is_feature: index === 0,
            alt_text: "",
        }));

    return {
        name: formData.name,
        slug: formData.slug,
        price: parseFloat(formData.price),
        stock_quantity: parseInt(formData.quantity),
        low_stock_threshold: parseInt(formData.lowStockThreshold),
        is_active: true,
        category_id: formData.categoryId,
        sku: formData.sku,
        is_tagged: formData.tags.length > 0,
        tags: formData.tags,
        images: processedImages,
        description: formData.description,
    };
}

export function buildUpdatePayload(
    formData: ProductFormData,
    images: ProductImage[],
) {
    // For updates, only send changed images (newly uploaded ones)
    const processedImages = images
        .filter((img) => img.status === "success")
        .map((img, index) => ({
            path: img.path,
            is_feature: index === 0,
            alt_text: "",
        }));

    return {
        name: formData.name,
        price: parseFloat(formData.price),
        stock_quantity: parseInt(formData.quantity),
        low_stock_threshold: parseInt(formData.lowStockThreshold),
        category_id: formData.categoryId,
        is_tagged: formData.tags.length > 0,
        tags: formData.tags,
        images: processedImages,
        description: formData.description,
        is_active: true
    };
}
