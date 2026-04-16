import type { ProductFormData } from "../types/product.types";

export const EMPTY_FORM_DATA: ProductFormData = {
    categoryId: "",
    name: "",
    slug: "",
    description: "",
    price: "0",
    sku: "",
    quantity: "0",
    lowStockThreshold: "5",
    tags: [],
};
