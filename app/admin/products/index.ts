// ─── Feature Barrel ──────────────────────────────────────────────────────────
// Import from here so consumers don't need to know the internal folder structure.

export { default as CreateProductLayout } from "./CreateProductLayout";
export { default as EditProductLayout } from "./EditProductLayout";

// Components (rarely needed outside the feature, but exported for flexibility)
export { default as ProductImagesCard } from "./components/ProductImagesCard";
export { default as AiSuggestionsCard } from "./components/AiSuggestionsCard";
export { default as ProductInformationCard } from "./components/ProductInformationCard";
export { default as PageHeader } from "./components/PageHeader";

// Hooks
export { useProductForm } from "./hooks/useProductForm";
export { useProductValidation } from "./hooks/useProductValidation";

// Types
export type {
    ProductFormData,
    ProductImage,
    AiSuggestions,
    AvailabilityState,
    ExistingProduct,
    Category,
} from "./types/product.types";