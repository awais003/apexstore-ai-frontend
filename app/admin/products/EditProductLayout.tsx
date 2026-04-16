"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import axios from "@/lib/axios";
import { useProductForm } from "./hooks/useProductForm";
import ProductImagesCard from "./components/ProductImagesCard";
import AiSuggestionsCard from "./components/AiSuggestionsCard";
import ProductInformationCard from "./components/ProductInformationCard";
import PageHeader from "./components/PageHeader";
import type { Product } from "./types/product.types";

interface EditProductLayoutProps {
  /** The product ID to load and update. */
  productId: number;
  /** Called after a successful save so the parent can navigate away, etc. */
  onSuccess?: () => void;
}

/**
 * Edit Product page.
 *
 * Fetches the existing product on mount, pre-fills every field,
 * and submits a PUT request on save — all while keeping the same
 * layout and component structure as CreateProductLayout.
 */
export default function EditProductLayout({
  productId,
  onSuccess,
}: EditProductLayoutProps) {
  const [initialProduct, setInitialProduct] = useState<Product | null>(null);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Fetch the existing product so we can pre-populate the form
  useEffect(() => {
    setFetchLoading(true);
    axios
      .get(`/admin/products/${productId}`)
      .then(({ data }) => {
        if (data.success) setInitialProduct(data.data);
        else setFetchError("Product not found.");
      })
      .catch(() => setFetchError("Failed to load product. Please try again."))
      .finally(() => setFetchLoading(false));
  }, [productId]);

  if (fetchLoading) return <LoadingScreen />;
  if (fetchError || !initialProduct)
    return <ErrorScreen message={fetchError ?? "Unexpected error"} />;

  return <EditForm initialProduct={initialProduct} onSuccess={onSuccess} />;
}

// ─── Inner form component (rendered once initialProduct is available) ─────────

function EditForm({
  initialProduct,
  onSuccess,
}: {
  initialProduct: Product;
  onSuccess?: () => void;
}) {
  const {
    formData,
    setFormData,
    images,
    setImages,
    suggestions,
    setSuggestions,
    errors,
    availability,
    setAvailability,
    isSubmitting,
    aiLoading,
    isGeneratingAiDescription,
    isGeneratingAiTags,
    handleUpdate,
    handleGetProductFromImages,
    handleApplyAiData,
    onGenerateAiDescription,
    onGenerateAiTags,
  } = useProductForm({ initialProduct, onSuccess });

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      <PageHeader
        title="Edit Product"
        isSubmitting={isSubmitting}
        isAiLoading={aiLoading}
        isAvailabilityLoading={
          availability.sku.loading || availability.slug.loading
        }
        submitLabel="Save Changes"
        submittingLabel="Saving..."
        onSubmit={() => handleUpdate(initialProduct.id)}
      />

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl px-6 py-6 space-y-6">
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3 items-start">
            <div className="xl:col-span-2">
              <ProductImagesCard
                images={images}
                setImages={setImages}
                onGenerate={handleGetProductFromImages}
                isAiLoading={aiLoading}
                errors={errors}
              />
            </div>
            <div className="flex flex-col h-full">
              <AiSuggestionsCard
                suggestions={suggestions}
                setSuggestions={setSuggestions}
                isLoading={aiLoading}
                onApply={handleApplyAiData}
                onRegenerate={handleGetProductFromImages}
              />
            </div>
          </div>

          <ProductInformationCard
            formData={formData}
            setFormData={setFormData}
            isGeneratingAiDescription={isGeneratingAiDescription}
            isGeneratingAiTags={isGeneratingAiTags}
            onGenerateAiDescription={onGenerateAiDescription}
            onGenerateAiTags={onGenerateAiTags}
            errors={errors}
            onAvailabilityChange={setAvailability}
            currentProductId={initialProduct.id}
          />
        </div>
      </main>
    </div>
  );
}

// ─── Loading / Error States ───────────────────────────────────────────────────

function LoadingScreen() {
  return (
    <div className="h-screen bg-gray-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-gray-500">
        <Loader2 size={32} className="animate-spin text-indigo-500" />
        <p className="text-sm font-medium">Loading product…</p>
      </div>
    </div>
  );
}

function ErrorScreen({ message }: { message: string }) {
  return (
    <div className="h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center space-y-2">
        <p className="text-sm font-semibold text-red-600">{message}</p>
        <button
          onClick={() => window.history.back()}
          className="text-xs text-gray-500 underline hover:text-gray-700"
        >
          Go back
        </button>
      </div>
    </div>
  );
}
