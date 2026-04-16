"use client";

import React, { ChangeEvent, useState } from "react";
import {
  CheckCircle2,
  Info,
  ChevronDown,
  Globe,
  FileText,
  Loader2,
  AlertCircle,
} from "lucide-react";
import CategoryImageUpload from "./CategoryImageUpload";
import {
  Category,
  CategoryFormData,
  CategoryFormImage,
} from "../types/category.types";

export interface CategoryFormProps {
  initialData?: Category;
  submitLabel: string;
  isSubmitting: boolean;
  formData: CategoryFormData;
  isNameValidating: boolean;
  isSlugValidating: boolean;
  isNameAvailable: boolean;
  isSlugAvailable: boolean;
  image: CategoryFormImage | null;
  errors: Record<string, string>;
  handleInputChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  handleImageUpload: (file: File) => void;
  onSubmit: () => void;
}

const CategoryForm = ({
  onSubmit,
  formData,
  isNameValidating,
  isSlugValidating,
  isNameAvailable,
  isSlugAvailable,
  handleInputChange,
  image,
  handleImageUpload,
  errors,
}: CategoryFormProps) => {
  const [descriptionExpanded, setDescriptionExpanded] = useState(true);

  // Professional font class (Inter/System Sans)
  const fontClass = "font-sans antialiased";

  return (
    <div
      className={`w-full space-y-8 animate-in fade-in duration-500 ${fontClass}`}
    >
      {/* ── IMAGE SECTION ── */}
      <section className="bg-white p-1 rounded-2xl">
        <CategoryImageUpload
          image={image}
          handleImageUpload={handleImageUpload}
          errors={errors}
        />
      </section>

      {/* ── PRIMARY DETAILS ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category Name */}
        <div className="group flex flex-col">
          <label className="flex items-center gap-2 text-[13px] font-bold tracking-tight text-[#0a0a0a] mb-2.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#f3f3f6] text-[#0a0a0a]">
              <FileText size={12} />
            </span>
            Category Name
            <span className="text-red-500 font-normal">*</span>
          </label>

          <div className="relative">
            <input
              name="name"
              type="text"
              autoComplete="off"
              className={`w-full rounded-xl border-[1.5px] bg-white px-4 py-3.5 text-[14px] font-medium transition-all duration-200 focus:outline-none focus:ring-4 
                ${
                  errors.name
                    ? "border-red-200 focus:border-red-500 focus:ring-red-500/10"
                    : "border-[#eaeaee] focus:border-[#0a0a0a] focus:ring-black/5 hover:border-[#cfcfd6]"
                }`}
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g. Smart Electronics"
            />

            {/* Name Validation State */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {isNameValidating ? (
                /* Show Loader when validation is in progress */
                <Loader2 size={18} className="animate-spin text-blue-500" />
              ) : (
                /* Show result icons only if name exists and validation is finished */
                formData.name && (
                  <>
                    {isNameAvailable ? (
                      <CheckCircle2
                        size={18}
                        className="text-green-500 fill-green-50 animate-in zoom-in duration-300"
                      />
                    ) : (
                      <AlertCircle
                        size={18}
                        className="text-red-500 fill-red-50 animate-in shake-in duration-300"
                      />
                    )}
                  </>
                )
              )}
            </div>
          </div>

          {errors.name && (
            <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-red-500">
              <AlertCircle size={12} /> {errors.name}
            </p>
          )}
        </div>

        {/* Category Slug */}
        <div className="group flex flex-col">
          <label className="flex items-center gap-2 text-[13px] font-bold tracking-tight text-[#0a0a0a] mb-2.5 font-sans">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#f3f3f6] text-[#0a0a0a]">
              <Globe size={12} />
            </span>
            Slug URL
            <Info size={13} className="text-gray-400 cursor-help" />
          </label>

          <div className="relative flex items-center overflow-hidden rounded-xl border-[1.5px] border-[#eaeaee] bg-[#f8f8fa] cursor-not-allowed transition-all duration-200">
            <span className="hidden lg:block select-none bg-[#f1f1f4] px-3 py-3.5 text-[10px] font-black uppercase tracking-widest text-[#a0a0ac] border-r border-[#eaeaee] font-sans">
              /category/
            </span>

            <input
              name="slug"
              type="text"
              disabled
              className="flex-1 bg-transparent px-4 py-3.5 text-[13px] font-semibold text-gray-400 cursor-not-allowed placeholder:text-gray-300 focus:outline-none font-sans"
              value={formData.slug}
              onChange={handleInputChange}
              placeholder="auto-generated-slug"
            />

            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {isSlugValidating ? (
                <Loader2 size={16} className="animate-spin text-blue-500" />
              ) : (
                formData.slug && (
                  <div
                    className={`h-1.5 w-1.5 rounded-full opacity-60 ${
                      isSlugAvailable
                        ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"
                        : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]"
                    }`}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── DESCRIPTION SECTION ── */}
      <div className="overflow-hidden rounded-2xl border border-[#eaeaee] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.02)]">
        <button
          type="button"
          className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-[#fbfbfc]"
          onClick={() => setDescriptionExpanded(!descriptionExpanded)}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0a0a0a] text-white">
              <FileText size={14} />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#0a0a0a]">
                Public Description
              </p>
              <p className="text-[11px] font-medium text-[#a0a0ac]">
                Tell users what this category is about
              </p>
            </div>
          </div>
          <ChevronDown
            size={18}
            className={`text-[#b0b0bc] transition-transform duration-300 ${descriptionExpanded ? "rotate-180" : ""}`}
          />
        </button>

        {descriptionExpanded && (
          <div className="px-5 pb-5 animate-in fade-in slide-in-from-top-2 duration-300">
            <textarea
              name="description"
              className="min-h-[140px] w-full rounded-xl border-[1.5px] border-[#eaeaee] bg-[#fafafa] p-4 text-[14px] font-medium leading-relaxed text-gray-700 transition-all focus:border-[#0a0a0a] focus:bg-white focus:outline-none focus:ring-4 focus:ring-black/5"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Craft a compelling description..."
              rows={4}
            />
            <div className="mt-2 flex justify-end">
              <p className="text-[10px] font-black uppercase tracking-widest text-[#d0d0d6]">
                {formData.description.length} / 500
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Error Summary Placeholder */}
      {Object.keys(errors).length > 0 && !errors.name && !errors.image && (
        <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4 border border-red-100">
          <AlertCircle size={16} className="text-red-600" />
          <p className="text-[12px] font-bold text-red-700">
            Please correct the highlighted errors before publishing.
          </p>
        </div>
      )}
    </div>
  );
};

export default CategoryForm;
