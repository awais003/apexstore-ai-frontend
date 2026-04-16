"use client";

import { useProductForm } from "./hooks/useProductForm";
import ProductImagesCard from "./components/ProductImagesCard";
import AiSuggestionsCard from "./components/AiSuggestionsCard";
import ProductInformationCard from "./components/ProductInformationCard";
import PageHeader from "./components/PageHeader";

export default function CreateProductLayout() {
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
    handleCreate,
    handleGetProductFromImages,
    handleApplyAiData,
    onGenerateAiDescription,
    onGenerateAiTags,
  } = useProductForm();

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      <PageHeader
        title="Add New Product"
        isSubmitting={isSubmitting}
        isAiLoading={aiLoading}
        isAvailabilityLoading={
          availability.sku.loading || availability.slug.loading
        }
        submitLabel="Publish"
        submittingLabel="Publishing..."
        onSubmit={handleCreate}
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
          />
        </div>
      </main>
    </div>
  );
}
