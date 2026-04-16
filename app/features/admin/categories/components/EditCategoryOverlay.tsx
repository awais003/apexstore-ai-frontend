"use client";

import React, { useEffect, useState } from "react";
import { X, Sparkles, Loader2, PencilLine, RefreshCw } from "lucide-react";
import CategoryForm from "./CategoryForm";
import { useCategoryForm } from "../hooks/useCategoryForm";
import { Category } from "../types/category.types";
import { CategoryService } from "../services/categoryService";

export interface EditCategoryOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (data: Category) => void; // Changed from onSubmit to match layout
  categoryId: number;
}

const EditFormWrapper = ({
  initialData,
  onSuccess,
  onClose,
}: {
  initialData: Category;
  onSuccess: (data: Category) => void;
  onClose: () => void;
}) => {
  const {
    formData,
    image,
    errors,
    isSubmitting,
    isNameValidating,
    isSlugValidating,
    isNameAvailable,
    isSlugAvailable,
    handleInputChange,
    handleImageUpload,
    submitForm,
  } = useCategoryForm(initialData);

  const handleUpdateSubmit = () => {
    submitForm((result) => {
      if (result) {
        onSuccess?.(result);
        onClose();
      }
    });
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto px-8 py-10 scrollbar-hide">
        <CategoryForm
          submitLabel="Update Category"
          isSubmitting={isSubmitting}
          formData={formData}
          isNameValidating={isNameValidating}
          isSlugValidating={isSlugValidating}
          isNameAvailable={isNameAvailable}
          isSlugAvailable={isSlugAvailable}
          handleInputChange={handleInputChange}
          image={image}
          handleImageUpload={handleImageUpload}
          errors={errors}
          onSubmit={() => {}}
        />
      </div>

      <div className="flex items-center justify-between gap-4 px-8 py-6 border-t border-gray-100 bg-[#fcfcfd]">
        <button
          className="px-6 py-3 text-[13px] font-bold text-gray-500 hover:text-gray-900 transition-colors"
          onClick={onClose}
        >
          Cancel Changes
        </button>

        <button
          disabled={isSubmitting}
          className={`group flex items-center gap-2.5 px-8 py-3.5 rounded-2xl text-[14px] font-bold transition-all duration-300 active:scale-95 shadow-xl
            ${
              isSubmitting
                ? "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
                : "bg-[#0a0a0a] text-white hover:bg-[#1a1a1a] hover:shadow-black/10 hover:-translate-y-0.5"
            }`}
          onClick={handleUpdateSubmit}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Updating...</span>
            </>
          ) : (
            <>
              <RefreshCw
                size={18}
                className="group-hover:rotate-180 transition-transform duration-500"
              />
              <span>Save Changes</span>
            </>
          )}
        </button>
      </div>
    </>
  );
};

// ── MAIN OVERLAY COMPONENT ──
const EditCategoryOverlay = ({
  isOpen,
  onClose,
  onSuccess, // Corrected prop name
  categoryId,
}: EditCategoryOverlayProps) => {
  const [initialData, setInitialData] = useState<Category | null>(null);
  const [isLoadingCategory, setIsLoadingCategory] = useState(false);

  useEffect(() => {
    if (isOpen && categoryId) {
      const fetchCategory = async () => {
        setIsLoadingCategory(true);
        try {
          const data = await CategoryService.getById(categoryId);
          setInitialData(data);
        } catch (error) {
          console.error("Error fetching category:", error);
        } finally {
          setIsLoadingCategory(false);
        }
      };
      fetchCategory();
    } else {
      setInitialData(null);
    }
  }, [isOpen, categoryId]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-[#0a0a0a]/60 backdrop-blur-md flex items-center justify-center z-[100] p-4 font-sans animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] bg-white rounded-[28px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] flex flex-col max-h-[92vh] overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-bottom-8 duration-500"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-white z-10">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0a0a0a] text-white shadow-lg shadow-black/10">
              <PencilLine size={22} />
            </div>
            <div>
              <h2 className="text-[19px] font-black tracking-tight text-[#0a0a0a]">
                Edit Category
              </h2>
              <div className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-blue-500 fill-blue-500" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                  ID: #{categoryId}
                </span>
              </div>
            </div>
          </div>
          <button
            className="group flex items-center justify-center w-10 h-10 bg-gray-50 rounded-full text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-300"
            onClick={onClose}
          >
            <X
              size={20}
              className="group-hover:rotate-90 transition-transform duration-300"
            />
          </button>
        </div>

        {/* Content Logic */}
        {isLoadingCategory || !initialData ? (
          <div className="flex flex-col items-center justify-center py-40 space-y-4">
            <Loader2 size={32} className="animate-spin text-blue-600" />
            <p className="text-[13px] font-bold text-gray-400 uppercase tracking-widest">
              Retrieving Category Data...
            </p>
          </div>
        ) : (
          <EditFormWrapper
            key={initialData.id}
            initialData={initialData}
            onSuccess={onSuccess} // Corrected prop name
            onClose={onClose}
          />
        )}
      </div>
    </div>
  );
};

export default EditCategoryOverlay;
