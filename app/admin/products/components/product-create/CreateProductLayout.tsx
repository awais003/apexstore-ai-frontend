"use client";

import ProductImagesCard from "./ProductImagesCard";
import AiSuggestionsCard from "./AiSuggestionsCard";
import ProductInformationCard from "./ProductInformationCard";
import { useState } from "react";
import { ProductImage } from "./ProductImagesCard";
import { Suggestions } from "./AiSuggestionsCard";
import axios from "@/lib/axios";
import { FormData } from "./ProductInformationCard";
import { AlertCircle, Loader2, X } from "lucide-react";
import toast from "react-hot-toast";
import { transformApiErrors } from "@/lib/utils/apiErrorHandler";

export default function CreateProductLayout() {
  const [images, setImages] = useState<ProductImage[]>([]);
  const [suggestions, setSuggestions] = useState<Suggestions | null>(null);
  const [aiLoading, setIsAiLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<FormData>({
    categoryId: "",
    name: "",
    slug: "",
    description: "",
    price: "0",
    sku: "",
    quantity: "0",
    lowStockThreshold: "5",
    tags: [],
  });
  const [isGeneratingAiDescription, setIsGeneratingAiDescription] =
    useState(false);
  const [isGeneratingAiTags, setIsGeneratingAiTags] = useState(false);
  const [availability, setAvailability] = useState({
    sku: { isUnique: true, loading: false },
    slug: { isUnique: true, loading: false },
  });
  const [isCreating, setIsCreating] = useState(false);

  // handle get product data from images
  const handleGetProductFromImages = async () => {
    const uploadedUrls = images
      .filter((img) => img.status === "success")
      .map((img) => img.url);

    if (uploadedUrls.length === 0) return alert("Upload images first!");

    setIsAiLoading(true);
    try {
      const response = await axios.post("/admin/products/from-image", {
        image_urls: uploadedUrls,
      });
      if (response.data.success) {
        const data = response.data.data;
        setSuggestions({
          name: data.name,
          description: data.description,
          tags: data.tags,
          category: data.category,
          attributes: data.attributes,
          seoMetaTitle: data.seo_meta_title,
          slug: data.slug,
          sku: data.sku,
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  // 2. The function that "Catches" the AI data
  const handleApplyAiData = (field: string, value: any) => {
    setFormData((prev) => {
      const updated = { ...prev };

      // Field Mapping Logic
      if (field === "name") {
        updated.name = value;
      } else if (field === "category" && value?.id) {
        updated.categoryId = value.id.toString(); // Ensure it's a string if your select expects it
      } else {
        // Handle description, sku, slug, tags directly
        (updated as Record<keyof FormData, FormData[keyof FormData]>)[
          field as keyof FormData
        ] = value;
      }

      return updated;
    });
  };

  // Generate ai description
  const onGenerateAiDescription = async (name: string, category: string) => {
    setIsGeneratingAiDescription(true);

    try {
      const response = await axios.post(
        "/admin/products/description/generate",
        {
          name,
          category,
        },
      );

      if (response.data.success) {
        const data = response.data.data;
        setSuggestions((prev) => ({ ...prev, description: data.description }));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGeneratingAiDescription(false);
    }
  };

  // Generate ai tags
  const onGenerateAiTags = async (name: string, category: string) => {
    setIsGeneratingAiTags(true);

    try {
      const response = await axios.post("/admin/products/tags/generate", {
        name,
        category,
        description: formData.description,
      });

      if (response.data.success) {
        const data = response.data.data;
        setSuggestions((prev) => ({ ...prev, tags: data.tags }));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGeneratingAiTags(false);
    }
  };

  // reset form
  const resetForm = () => {
    setFormData({
      categoryId: "",
      name: "",
      slug: "",
      description: "",
      price: "0",
      sku: "",
      quantity: "0",
      lowStockThreshold: "5",
      tags: [],
    });

    // Clear images and AI suggestions too
    setImages([]);
    setSuggestions(null);

    // Reset the validation hook state if possible,
    // or it will naturally reset as the fields empty.
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    const price = parseFloat(formData.price);
    const quantity = parseInt(formData.quantity);
    const lowStockThreshold = parseInt(formData.lowStockThreshold);

    if (images.length < 1) newErrors.images = "At least 1 image is required";
    if (!formData.name) newErrors.name = "Product name is required";
    if (!formData.categoryId) newErrors.category = "Please select a category";
    if (!formData.description)
      newErrors.description = "Description is required";
    if (isNaN(price)) {
      formData.price = "Price is required";
    } else if (price <= 0) {
      newErrors.price = "Price must be greater than 0";
    }
    if (!formData.sku) newErrors.sku = "SKU is required for inventory tracking";
    if (isNaN(quantity)) {
      newErrors.quantity = "Product stock is required";
    }
    if (isNaN(lowStockThreshold)) {
      newErrors.lowStockThreshold =
        "Minimum stock is required for alert and analysis";
    }

    // Check the availability hook status
    if (!availability.sku.isUnique)
      newErrors.sku = "This SKU is already in use";
    if (!availability.slug.isUnique)
      newErrors.slug = "This URL handle is already taken";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateProduct = async () => {
    if (!validateForm()) return;

    setErrors({}); // clear errors

    const processedImages = images
      .filter((img) => img.status === "success")
      .map((img, index) => ({
        url: img.path,
        is_feature: index === 0,
        alt_text: "",
      }));

    const payload = {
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

    try {
      setIsCreating(true);
      const response = await axios.post("/admin/products/create", payload);
      if (response.data.success) {
        resetForm();
        toast.success("Product published successfully");
      }
    } catch (error: any) {
      console.error("Error while creating product", error);
      toast.error(error.parsedMessage);
      console.log("🚀 Component Received Error:", {
        isValidationError: error.isValidationError,
        fieldErrors: error.fieldErrors,
        message: error.parsedMessage,
      });

      // If the interceptor found field-specific errors, apply them to the UI
      if (error.isValidationError && error.fieldErrors) {
        setErrors(error.fieldErrors);

        // Auto-scroll to the first problematic field
        const firstField = Object.keys(error.validationErrors)[0];
        const element = document.getElementsByName(firstField)[0];
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      {/* HEADER */}
      <header className="sticky top-0 z-50 shrink-0 border-b border-gray-200 bg-white px-6 py-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">
            Add New Product
          </h1>

          <div className="flex items-center gap-3">
            <button className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              Save Draft
            </button>
            <button
              onClick={handleCreateProduct}
              // Disable the button if saving, if AI is thinking, or if SKU/Slug checks are pending
              disabled={
                isCreating ||
                aiLoading ||
                availability.sku.loading ||
                availability.slug.loading
              }
              className={`relative flex items-center justify-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold transition-all duration-200 
    ${
      isCreating
        ? "bg-blue-400 cursor-not-allowed text-white/90"
        : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
    }`}
            >
              {isCreating ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Publishing...</span>
                </>
              ) : (
                <span>Publish</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* SCROLLABLE CONTENT */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl px-6 py-6 space-y-6">
          {/* Added items-stretch to ensure children in the same row have equal height */}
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
                onApply={(f, v) => {
                  handleApplyAiData(f, v);
                }}
                onRegenerate={() => {}}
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
