"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Sparkles, X, ChevronDown } from "lucide-react";
import axios from "@/lib/axios";
import "easymde/dist/easymde.min.css";
import { useProductValidation } from "@/app/admin/products/hooks/useProductValidation";
import dynamic from "next/dynamic";
import type EasyMDE from "easymde";

const SimpleMDE = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
});

import "easymde/dist/easymde.min.css";

interface Category {
  id: number;
  name: string;
}

export interface FormData {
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

interface ProductInformationProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  isGeneratingAiDescription: boolean;
  isGeneratingAiTags: boolean;
  onGenerateAiDescription: (name: string, category: string) => void;
  onGenerateAiTags: (name: string, category: string) => void;
  errors: Record<string, string>;
  onAvailabilityChange: (availability: {
    sku: { isUnique: boolean; loading: boolean };
    slug: { isUnique: boolean; loading: boolean };
  }) => void;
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
}: ProductInformationProps) {
  const [tagInput, setTagInput] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  /*const [formData, setFormData] = useState({
    categoryId: "",
    title: "",
    slug: "",
    description: "",
    price: 0.0,
    sku: "",
    quantity: 0,
    lowStockThreshold: 5,
    tags: [] as string[],
  });*/

  const { availability, validateField } = useProductValidation();

  useEffect(() => {
    const fetchCategories = async () => {
      const response = await axios.get("/admin/categories/all");
      const response_data = response.data;
      if (response_data.success) {
        const data = response_data.data;
        setCategories(data.categories);
      }
    };
    fetchCategories();
  }, []);

  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "") // Remove special characters
      .replace(/[\s_-]+/g, "-") // Replace spaces/underscores with hyphens
      .replace(/^-+|-+$/g, ""); // Remove leading/trailing hyphens
  };

  const options = useMemo<EasyMDE.Options>(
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

  const handleDescriptionChange = useCallback((value: string) => {
    setFormData((prev) => ({
      ...prev,
      description: value,
    }));
  }, []);

  const addTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const tag = tagInput.trim().toLowerCase();
      if (tag && !formData.tags.includes(tag)) {
        setFormData({ ...formData, tags: [...formData.tags, tag] });
        setTagInput("");
      }
    }
  };

  const removeTag = (indexToRemove: number) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((_, index) => index !== indexToRemove),
    });
  };

  // check slug availability
  useEffect(() => {
    const timer = setTimeout(() => {
      validateField("slug", formData.slug);
    }, 600);

    return () => clearTimeout(timer);
  }, [formData.slug]);

  // check sku availability
  useEffect(() => {
    const timer = setTimeout(() => {
      validateField("sku", formData.sku);
    }, 600);

    return () => clearTimeout(timer);
  }, [formData.sku]);

  useEffect(() => {
    onAvailabilityChange({
      sku: {
        isUnique: availability.sku.isUnique,
        loading: availability.sku.loading,
      },
      slug: {
        isUnique: availability.slug.isUnique,
        loading: availability.slug.loading,
      },
    });
  }, [availability, onAvailabilityChange]);

  const handleGenerateAiDescriptionClick = () => {
    if (!formData.categoryId || !formData.name) {
      alert("Product name and category required to generate AI description");
      return;
    }

    const selectedCat = categories.find(
      (c) => c.id.toString() === formData.categoryId.toString(),
    );
    const categoryName = selectedCat ? selectedCat.name : "General";
    onGenerateAiDescription(formData.name, categoryName);
  };

  const handleGenerateAiTagsClick = () => {
    if (!formData.categoryId || !formData.name) {
      alert("Product name and category required to generate AI description");
      return;
    }

    const selectedCat = categories.find(
      (c) => c.id.toString() === formData.categoryId.toString(),
    );
    const categoryName = selectedCat ? selectedCat.name : "General";
    onGenerateAiTags(formData.name, categoryName);
  };

  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden font-sans">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
        <h2 className="text-sm font-semibold text-gray-800">
          Product Information
        </h2>
      </div>

      <div className="p-6 space-y-8">
        {/* 1. PRIMARY IDENTITY */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-2 space-y-0">
            <label className="text-sm font-medium text-gray-700">Title</label>
            <input
              placeholder="e.g. Short sleeve t-shirt"
              className={`w-full h-[38px] rounded-md border border-gray-300 px-3 text-sm outline-none transition-all ${
                errors.name
                  ? "border-red-500 bg-red-50 focus:ring-1 focus:ring-red-500"
                  : "border-gray-300 focus:ring-1 focus:ring-black"
              }`}
              type="text"
              name="title"
              value={formData.name}
              onChange={(e) => {
                const newTitle = e.target.value;
                setFormData({
                  ...formData,
                  name: newTitle,
                  slug: slugify(newTitle),
                });
              }}
            />
            {errors.name && (
              <p className="text-[11px] font-medium text-red-500 mt-1 animate-in fade-in slide-in-from-top-1">
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-0">
            <label className="text-sm font-medium text-gray-700">
              Category
            </label>
            <div className="relative">
              <select
                value={formData.categoryId}
                onChange={(e) =>
                  setFormData({ ...formData, categoryId: e.target.value })
                }
                className={`w-full h-[38px] appearance-none rounded-md border px-3 text-sm outline-none bg-white ${errors.category ? "border-red-500 bg-red-50 focus:ring-1 focus:ring-red-500" : "border-gray-300 focus:ring-1 focus:ring-black"}`}
              >
                <option value="" disabled>
                  Select category
                </option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="absolute right-3 top-2.5 text-gray-400 pointer-events-none"
              />
            </div>
            {errors.category && (
              <p className="text-[11px] font-medium text-red-500 mt-1">
                {errors.category}
              </p>
            )}
          </div>

          <div className="space-y-0">
            <label className="text-sm font-medium text-gray-700">
              Handle / Slug
            </label>
            <input
              placeholder="slug-url"
              className={`w-full h-[38px] rounded-md border -300 px-3 text-sm bg-gray-50 text-gray-500 focus:outline-none cursor-not-allowed ${
                errors.name ? "border-red-500 bg-red-50" : "border-gray-300"
              }`}
              readOnly
              value={formData.slug}
            />
            {availability.slug.loading && (
              <span className="text-[10px] text-blue-500 leading-none mt-1 ml-1">
                checking...
              </span>
            )}
            {!availability.slug.isUnique && (
              <p className="text-[11px] font-medium text-red-500 mt-1">
                not available, change your title
              </p>
            )}
            {errors.slug && (
              <p className="text-[11px] font-medium text-red-500 mt-1">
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
            <button
              type="button" // Prevent form submission
              onClick={() => handleGenerateAiDescriptionClick()}
              disabled={isGeneratingAiDescription}
              className={`flex items-center gap-1 text-xs font-medium transition-all
        ${
          isGeneratingAiDescription
            ? "text-gray-400 cursor-not-allowed"
            : "text-indigo-600 hover:text-indigo-700 active:scale-95"
        }`}
            >
              {isGeneratingAiDescription ? (
                <>
                  <div className="h-3 w-3 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                  AI is thinking...
                </>
              ) : (
                <>
                  <Sparkles size={14} /> Generate with AI
                </>
              )}
            </button>
          </div>
          <SimpleMDE
            className={`${errors.description ? "bg-red-50" : ""}`}
            value={formData.description}
            onChange={handleDescriptionChange}
            options={options}
          />
        </div>

        {/* 3. COMMERCIAL DATA */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200">
          <div className="space-y-0">
            <label className="text-sm font-medium text-gray-700">Price</label>
            <div className="relative h-[38px]">
              <span className="absolute left-3 top-2 text-gray-400 text-sm">
                $
              </span>
              <input
                type="number"
                className={`w-full h-full rounded-md border border-gray-300 pl-7 pr-3 text-sm outline-none ${
                  errors.price
                    ? "border-red-500 bg-red-50 focus:ring-1 focus:ring-red-500"
                    : "border-gray-300 focus:ring-1 focus:ring-black"
                }`}
                placeholder="0.00"
                value={formData.price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: e.target.value,
                  })
                }
              />
              {errors.price && (
                <p className="text-[11px] font-medium text-red-500 mt-1">
                  {errors.price}
                </p>
              )}
            </div>
          </div>
          <div className="space-y-0">
            <label className="text-sm font-medium text-gray-700">SKU</label>
            <input
              className={`w-full h-[38px] rounded-md border ${(!availability.sku.isUnique && !availability.sku.loading) || errors.sku ? "border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50" : "border-gray-300 focus:ring-1 focus:ring-black"} px-3 text-sm outline-none`}
              placeholder="Stock unit"
              value={formData.sku}
              onChange={(e) =>
                setFormData({ ...formData, sku: e.target.value })
              }
            />
            {availability.sku.loading && (
              <span className="text-[10px] text-blue-500 leading-none mt-1 ml-1">
                checking...
              </span>
            )}
            {!availability.sku.isUnique && !availability.sku.loading && (
              <span className="text-[11px] font-bold text-red-500 leading-none mt-1 ml-1">
                already take
              </span>
            )}
            {errors.sku && (
              <p className="text-[11px] font-medium text-red-500 mt-1">
                {errors.sku}
              </p>
            )}
          </div>
          <div className="space-y-0">
            <label className="text-sm font-medium text-gray-700">
              Quantity
            </label>
            <input
              type="number"
              className={`w-full h-[38px] rounded-md border border-gray-300 px-3 text-sm outline-none ${
                errors.quantity
                  ? "border-red-500 bg-red-50 focus:ring-1 focus:ring-red-500"
                  : "border-gray-300 focus:ring-1 focus:ring-black"
              }`}
              placeholder="0"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
            />
            {errors.quantity && (
              <p className="text-[11px] font-medium text-red-500 mt-1">
                {errors.quantity}
              </p>
            )}
          </div>
          <div className="space-y-0">
            <label className="text-sm font-medium text-gray-700">
              Low stock threshold
            </label>
            <input
              type="number"
              className={`w-full h-[38px] rounded-md border border-gray-300 px-3 text-sm outline-none ${
                errors.lowStockThreshold
                  ? "border-red-500 bg-red-50 focus:ring-1 focus:ring-red-500"
                  : "border-gray-300 focus:ring-1 focus:ring-black"
              }`}
              placeholder="Alert at..."
              value={formData.lowStockThreshold}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  lowStockThreshold: e.target.value,
                })
              }
            />
            {errors.lowStockThreshold && (
              <p className="text-[11px] font-medium text-red-500 mt-1">
                {errors.lowStockThreshold}
              </p>
            )}
          </div>
        </div>

        {/* 4. METADATA: Tags */}
        <div className="pt-6 border-t border-gray-200">
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-gray-700">Tags</label>
              <button
                type="button" // Prevent form submission
                onClick={() => handleGenerateAiTagsClick()}
                disabled={isGeneratingAiTags}
                className={`flex items-center gap-1 text-xs font-medium transition-all
        ${
          isGeneratingAiTags
            ? "text-gray-400 cursor-not-allowed"
            : "text-indigo-600 hover:text-indigo-700 active:scale-95"
        }`}
              >
                {isGeneratingAiTags ? (
                  <>
                    <div className="h-3 w-3 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                    AI is thinking...
                  </>
                ) : (
                  <>
                    <Sparkles size={14} /> Auto Tag
                  </>
                )}
              </button>
            </div>
            <div
              className={`min-h-[42px] p-1.5 w-full rounded-md border flex flex-wrap gap-2 transition-all border-gray-300 focus-within:ring-1 focus-within:ring-black bg-white`}
            >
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
                className={`flex-1 min-w-[120px] outline-none text-sm px-1 h-[30px] `}
              />
            </div>
            {errors.tags && (
              <p className="text-[11px] font-medium text-red-500 mt-1">
                {errors.tags}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
