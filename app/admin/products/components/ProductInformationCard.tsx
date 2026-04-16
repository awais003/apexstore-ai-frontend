"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Sparkles, X } from "lucide-react";
import axios from "@/lib/axios";
import "easymde/dist/easymde.min.css";
import dynamic from "next/dynamic";
import type EasyMDE from "easymde";
import type {
  ProductFormData,
  Category,
  AvailabilityState,
} from "../types/product.types";
import { useProductValidation } from "../hooks/useProductValidation";
import { slugify } from "../utils/product.utils";
import toast from "react-hot-toast";

const SimpleMDE = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
});

interface ProductInformationCardProps {
  formData: ProductFormData;
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>;
  isGeneratingAiDescription: boolean;
  isGeneratingAiTags: boolean;
  onGenerateAiDescription: (name: string, category: string) => void;
  onGenerateAiTags: (name: string, category: string) => void;
  errors: Record<string, string>;
  onAvailabilityChange: (availability: AvailabilityState) => void;
  /**
   * When editing, pass the product ID so the uniqueness checks
   * correctly exclude the product's own SKU / slug.
   */
  currentProductId?: number;
}

export default function ProductInformationCard({
  formData,
  setFormData,
  isGeneratingAiDescription,
  isGeneratingAiTags,
  onGenerateAiDescription,
  onGenerateAiTags,
  errors,
  onAvailabilityChange,
  currentProductId,
}: ProductInformationCardProps) {
  const [tagInput, setTagInput] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);

  const { availability, validateField } =
    useProductValidation(currentProductId);

  // ─── Fetch Categories ──────────────────────────────────────────────────────
  useEffect(() => {
    axios
      .get("/admin/categories/all")
      .then(({ data }) => {
        if (data.success) setCategories(data.data.categories);
      })
      .catch(console.error);
  }, []);

  // ─── Sync availability up to parent ───────────────────────────────────────
  useEffect(() => {
    onAvailabilityChange(availability);
  }, [availability, onAvailabilityChange]);

  // ─── Debounced Uniqueness Checks ───────────────────────────────────────────
  useEffect(() => {
    if (currentProductId) return;

    const timer = setTimeout(() => validateField("slug", formData.slug), 600);
    return () => clearTimeout(timer);
  }, [formData.slug]);

  useEffect(() => {
    if (currentProductId) return;

    const timer = setTimeout(() => validateField("sku", formData.sku), 600);
    return () => clearTimeout(timer);
  }, [formData.sku]);

  // ─── SimpleMDE Options ─────────────────────────────────────────────────────
  const mdeOptions = useMemo<EasyMDE.Options>(
    () => ({
      spellChecker: false,
      autofocus: false,
      placeholder: "Enter product description...",
      toolbar: [
        "bold",
        "italic",
        "heading",
        "|",
        "quote",
        "unordered-list",
        "ordered-list",
        "|",
        "link",
        "preview",
      ],
    }),
    [],
  );

  const handleDescriptionChange = useCallback(
    (value: string) => setFormData((prev) => ({ ...prev, description: value })),
    [setFormData],
  );

  // ─── Tag Helpers ───────────────────────────────────────────────────────────
  const addTag = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== ",") return;
    e.preventDefault();
    const tag = tagInput.trim().toLowerCase();
    if (tag && !formData.tags.includes(tag)) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, tag] }));
      setTagInput("");
    }
  };

  const removeTag = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index),
    }));
  };

  // ─── AI Trigger Guards ─────────────────────────────────────────────────────
  const getCategoryName = () => {
    const cat = categories.find(
      (c) => c.id.toString() === formData.categoryId.toString(),
    );
    return cat?.name ?? "General";
  };

  const handleGenerateDescription = () => {
    if (!formData.categoryId || !formData.name) {
      toast.error(
        "Product name and category are required to generate an AI description.",
      );
      return;
    }
    onGenerateAiDescription(formData.name, getCategoryName());
  };

  const handleGenerateTags = () => {
    if (!formData.categoryId || !formData.name) {
      toast.error(
        "Product name and category are required to auto-generate tags.",
      );
      return;
    }
    onGenerateAiTags(formData.name, getCategoryName());
  };

  // ─── Field Helpers ─────────────────────────────────────────────────────────
  const inputClass = (errorKey: string) =>
    `w-full h-[38px] rounded-md border px-3 text-sm outline-none transition-all ${
      errors[errorKey]
        ? "border-red-500 bg-red-50 focus:ring-1 focus:ring-red-500"
        : "border-gray-300 focus:ring-1 focus:ring-black"
    }`;

  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden font-sans">
      <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
        <h2 className="text-sm font-semibold text-gray-800">
          Product Information
        </h2>
      </div>

      <div className="p-6 space-y-8">
        {/* 1. PRIMARY IDENTITY: Name, Category, Slug */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Name */}
          <div className="lg:col-span-2 space-y-1">
            <label className="text-sm font-medium text-gray-700">Title</label>
            <input
              name="title"
              placeholder="e.g. Short sleeve t-shirt"
              className={inputClass("name")}
              type="text"
              value={formData.name}
              /*onChange={(e) => {
                const name = e.target.value;
                setFormData((prev) => ({ ...prev, name, slug: slugify(name) }));
              }} 
                */
              onChange={(e) => {
                const name = e.target.value;
                setFormData((prev) => ({
                  ...prev,
                  name,
                  // Only update slug if NOT in edit mode
                  ...(!currentProductId && { slug: slugify(name) }),
                }));
              }}
            />
            {errors.name && (
              <p className="text-[11px] font-medium text-red-500">
                {errors.name}
              </p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Category
            </label>
            <div className="relative">
              <select
                className={`${inputClass("category")} appearance-none pr-8`}
                value={formData.categoryId}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    categoryId: e.target.value,
                  }))
                }
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id.toString()}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <span className="absolute right-2.5 top-2.5 pointer-events-none text-gray-400">
                ▾
              </span>
            </div>
            {errors.category && (
              <p className="text-[11px] font-medium text-red-500">
                {errors.category}
              </p>
            )}
          </div>

          {/* Slug (read-only, auto-derived) */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              URL Handle
            </label>
            <div className="flex items-center h-[38px] rounded-md border border-gray-200 bg-gray-50 px-3 text-sm text-gray-500 overflow-hidden">
              <span className="text-gray-400 shrink-0">/products/</span>
              <span className="truncate font-mono text-gray-700">
                {formData.slug}
              </span>
            </div>
            {availability.slug.loading && (
              <span className="text-[10px] text-blue-500">checking...</span>
            )}
            {!availability.slug.isUnique && !availability.slug.loading && (
              <p className="text-[11px] font-medium text-red-500">
                Not available — change your title
              </p>
            )}
            {errors.slug && (
              <p className="text-[11px] font-medium text-red-500">
                {errors.slug}
              </p>
            )}
          </div>
        </div>

        {/* 2. DESCRIPTION */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">
              Description
            </label>
            <AiButton
              isLoading={isGeneratingAiDescription}
              label="Generate with AI"
              loadingLabel="AI is thinking..."
              onClick={handleGenerateDescription}
            />
          </div>
          <SimpleMDE
            className={errors.description ? "bg-red-50" : ""}
            value={formData.description}
            onChange={handleDescriptionChange}
            options={mdeOptions}
          />
          {errors.description && (
            <p className="text-[11px] font-medium text-red-500">
              {errors.description}
            </p>
          )}
        </div>

        {/* 3. COMMERCIAL DATA: Price, SKU, Quantity, Low Stock */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200">
          {/* Price */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Price</label>
            <div className="relative h-[38px]">
              <span className="absolute left-3 top-2 text-gray-400 text-sm">
                $
              </span>
              <input
                type="number"
                className={`w-full h-full rounded-md border pl-7 pr-3 text-sm outline-none ${
                  errors.price
                    ? "border-red-500 bg-red-50 focus:ring-1 focus:ring-red-500"
                    : "border-gray-300 focus:ring-1 focus:ring-black"
                }`}
                placeholder="0.00"
                value={formData.price}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, price: e.target.value }))
                }
              />
            </div>
            {errors.price && (
              <p className="text-[11px] font-medium text-red-500">
                {errors.price}
              </p>
            )}
          </div>

          {/* SKU */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">SKU</label>
            <input
              className={`w-full h-[38px] rounded-md border px-3 text-sm outline-none ${
                (!availability.sku.isUnique && !availability.sku.loading) ||
                errors.sku
                  ? "border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50"
                  : "border-gray-300 focus:ring-1 focus:ring-black"
              } ${
                currentProductId
                  ? "bg-gray-50 border-gray-200 text-gray-500 cursor-not-allowed select-none"
                  : inputClass("sku")
              }`}
              disabled={!!currentProductId}
              placeholder="Stock unit"
              value={formData.sku}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, sku: e.target.value }))
              }
            />
            {availability.sku.loading && (
              <span className="text-[10px] text-blue-500">checking...</span>
            )}
            {!availability.sku.isUnique && !availability.sku.loading && (
              <span className="text-[11px] font-bold text-red-500">
                Already taken
              </span>
            )}
            {errors.sku && (
              <p className="text-[11px] font-medium text-red-500">
                {errors.sku}
              </p>
            )}
          </div>

          {/* Quantity */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Quantity
            </label>
            <input
              type="number"
              className={inputClass("quantity")}
              placeholder="0"
              value={formData.quantity}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, quantity: e.target.value }))
              }
            />
            {errors.quantity && (
              <p className="text-[11px] font-medium text-red-500">
                {errors.quantity}
              </p>
            )}
          </div>

          {/* Low Stock Threshold */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Low stock threshold
            </label>
            <input
              type="number"
              className={inputClass("lowStockThreshold")}
              placeholder="Alert at..."
              value={formData.lowStockThreshold}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  lowStockThreshold: e.target.value,
                }))
              }
            />
            {errors.lowStockThreshold && (
              <p className="text-[11px] font-medium text-red-500">
                {errors.lowStockThreshold}
              </p>
            )}
          </div>
        </div>

        {/* 4. TAGS */}
        <div className="pt-6 border-t border-gray-200 space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">Tags</label>
            <AiButton
              isLoading={isGeneratingAiTags}
              label="Auto Tag"
              loadingLabel="AI is thinking..."
              onClick={handleGenerateTags}
            />
          </div>
          <div className="min-h-[42px] p-1.5 w-full rounded-md border border-gray-300 focus-within:ring-1 focus-within:ring-black flex flex-wrap gap-2 bg-white">
            {formData.tags.map((tag, index) => (
              <span
                key={index}
                className="flex items-center gap-1 bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs border border-gray-200"
              >
                {tag}
                <button
                  onClick={() => removeTag(index)}
                  className="hover:text-red-500"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={addTag}
              placeholder="Add tag..."
              className="flex-1 min-w-[120px] outline-none text-sm px-1 h-[30px]"
            />
          </div>
          {errors.tags && (
            <p className="text-[11px] font-medium text-red-500">
              {errors.tags}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Shared AI Trigger Button ─────────────────────────────────────────────────

function AiButton({
  isLoading,
  label,
  loadingLabel,
  onClick,
}: {
  isLoading: boolean;
  label: string;
  loadingLabel: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      className={`flex items-center gap-1 text-xs font-medium transition-all ${
        isLoading
          ? "text-gray-400 cursor-not-allowed"
          : "text-indigo-600 hover:text-indigo-700 active:scale-95"
      }`}
    >
      {isLoading ? (
        <>
          <div className="h-3 w-3 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
          {loadingLabel}
        </>
      ) : (
        <>
          <Sparkles size={14} /> {label}
        </>
      )}
    </button>
  );
}
