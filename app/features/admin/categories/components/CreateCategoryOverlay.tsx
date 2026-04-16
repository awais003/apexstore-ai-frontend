"use client";

import React from "react";
import {
  X,
  Sparkles,
  Loader2,
  FolderPlus,
  CheckCircle2,
  ArrowUpCircle,
} from "lucide-react";
import CategoryForm from "./CategoryForm";
import { useCategoryForm } from "../hooks/useCategoryForm";
import { Category } from "../types/category.types";

export interface CreateCategoryOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (data: Category) => void;
}

const CreateCategoryOverlay = ({
  isOpen,
  onClose,
  onSuccess,
}: CreateCategoryOverlayProps) => {
  if (!isOpen) return null;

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
  } = useCategoryForm();

  const handleFinalSubmit = async () => {
    submitForm((result) => {
      onSuccess?.(result);
    });
  };

  return (
    <div
      className="fixed inset-0 bg-[#0a0a0a]/60 backdrop-blur-md flex items-center justify-center z-[100] p-4 font-sans animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] bg-white rounded-[28px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] flex flex-col max-h-[92vh] overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-bottom-8 duration-500"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── HEADER ── */}
        <div className="relative flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-white z-10">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0a0a0a] text-white shadow-lg shadow-black/10">
              <FolderPlus size={22} />
            </div>
            <div>
              <h2 className="text-[19px] font-black tracking-tight text-[#0a0a0a]">
                New Category
              </h2>
              <div className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-blue-500 fill-blue-500" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                  ApexStore AI Engine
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

        {/* ── SCROLLABLE CONTENT ── */}
        <div className="flex-1 overflow-y-auto px-8 py-10 scrollbar-hide selection:bg-black selection:text-white">
          <CategoryForm
            submitLabel="Create Category"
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

        {/* ── FOOTER ACTIONS ── */}
        <div className="flex items-center justify-between gap-4 px-8 py-6 border-t border-gray-100 bg-[#fcfcfd]">
          <button
            className="px-6 py-3 text-[13px] font-bold text-gray-500 hover:text-gray-900 transition-colors"
            onClick={onClose}
          >
            Discard Draft
          </button>

          <div className="flex items-center gap-3">
            <button
              disabled={isSubmitting}
              className={`group flex items-center gap-2.5 px-8 py-3.5 rounded-2xl text-[14px] font-bold transition-all duration-300 active:scale-95 shadow-xl
                ${
                  isSubmitting
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
                    : "bg-[#0a0a0a] text-white hover:bg-[#1a1a1a] hover:shadow-black/20 hover:-translate-y-0.5"
                }`}
              onClick={handleFinalSubmit}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <ArrowUpCircle
                    size={18}
                    className="group-hover:translate-y-[-2px] transition-transform"
                  />
                  <span>Publish Category</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCategoryOverlay;
