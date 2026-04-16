import React, { useRef, useState } from "react";
import { CategoryFormImage } from "../types/category.types";

export interface CategoryImageUploadProps {
  image?: CategoryFormImage | null;
  handleImageUpload: (file: File) => void;
  errors: Record<string, string>;
}

const CategoryImageUpload = ({
  image,
  handleImageUpload,
  errors,
}: CategoryImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check if there is an explicit error for the image field
  const hasImageError = !!errors.image;

  const onContainerClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    handleImageUpload(file);
    e.target.value = "";
  };

  const retryUpload = (e: React.MouseEvent, img: CategoryFormImage) => {
    e.stopPropagation();
    if (!img.file) return;
    handleImageUpload(img.file);
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <label className="block text-sm font-bold text-gray-700">
          Category Icon
        </label>
        {hasImageError && (
          <span className="text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-100 px-2 py-0.5 rounded">
            Required
          </span>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInput}
        accept="image/*"
        className="hidden"
      />

      <div
        className={`relative w-40 h-40 rounded-3xl border-2 border-dashed transition-all duration-300 group flex items-center justify-center overflow-hidden
          ${isDragging ? "border-blue-500 bg-blue-50 scale-95" : "bg-gray-50 border-gray-300 hover:border-blue-400 hover:bg-gray-100"}
          ${hasImageError ? "border-red-500 bg-red-50 animate-pulse" : ""}
        `}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files?.[0];
          if (file) handleImageUpload(file);
        }}
        onClick={onContainerClick}
      >
        {image ? (
          <div className="relative w-full h-full cursor-pointer">
            <img
              src={image.url}
              alt="Category Icon"
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                image.status === "uploading" ? "opacity-30" : "opacity-100"
              }`}
            />

            {/* Success Hover State */}
            {image.status === "success" && (
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/30">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                    />
                  </svg>
                </div>
              </div>
            )}

            {/* Uploading Spinner */}
            {image.status === "uploading" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/40">
                <div className="w-9 h-9 border-[3px] border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-[10px] font-black text-blue-700 mt-3 uppercase tracking-tighter">
                  Uploading
                </p>
              </div>
            )}

            {/* Error State */}
            {image.status === "error" && (
              <div className="absolute inset-0 bg-red-50/95 flex flex-col items-center justify-center p-3 text-center">
                <p className="text-[10px] font-bold text-red-600 uppercase mb-2">
                  Upload Failed
                </p>
                <button
                  type="button"
                  onClick={(e) => retryUpload(e, image)}
                  className="px-4 py-1.5 bg-red-600 text-white text-[10px] font-bold rounded-full hover:bg-red-700 shadow-lg transition-all active:scale-95"
                >
                  RETRY
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center cursor-pointer p-4 group">
            <div
              className={`w-12 h-12 mb-3 rounded-2xl flex items-center justify-center transition-all duration-300 
              ${hasImageError ? "bg-red-100 text-red-600" : "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"}`}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
            <p
              className={`text-[10px] font-bold uppercase tracking-widest ${hasImageError ? "text-red-500" : "text-gray-400 group-hover:text-blue-600"}`}
            >
              Select Icon
            </p>
          </div>
        )}
      </div>

      {hasImageError && (
        <div className="mt-2 flex items-center gap-1.5 text-red-600">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          <p className="text-xs font-semibold">{errors.image}</p>
        </div>
      )}
    </div>
  );
};

export default CategoryImageUpload;
