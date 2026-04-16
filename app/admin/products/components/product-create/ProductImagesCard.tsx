"use client";

import { useRef, useState } from "react";
import {
  Sparkles,
  UploadCloud,
  X,
  Plus,
  ImageIcon,
  Star,
  Loader2,
  RefreshCcw,
  AlertCircle,
} from "lucide-react";
import axios from "@/lib/axios";

export interface ProductImage {
  id: string;
  file?: File;
  url: string;
  path: string;
  status: "uploading" | "success" | "error";
}

interface ProductImageProps {
  images: ProductImage[];
  setImages: React.Dispatch<React.SetStateAction<ProductImage[]>>;
  onGenerate: () => void;
  isAiLoading: boolean;
  errors: Record<string, string>;
}

export default function ProductImagesCard({
  images,
  setImages,
  onGenerate,
  isAiLoading,
  errors,
}: ProductImageProps) {
  //const [images, setImages] = useState<ProductImage[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasImageError = !!errors.images;

  // handle file input
  const handleFileInput = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const id = Date.now().toString();
    const localPrev = URL.createObjectURL(file);

    const newImage: ProductImage = {
      id,
      file,
      url: localPrev,
      path: "",
      status: "uploading",
    };

    setImages((prev) => [...prev, newImage]);
    uploadFile(file, id);
  };

  // upload file to server
  const uploadFile = async (file: File, id: string) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", "product");

    try {
      const response = await axios.post("/media/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const response_data = response.data;

      if (response_data.success) {
        const data = response_data.data;
        setImages((prev) =>
          prev.map((img) =>
            img.id === id
              ? {
                  ...img,
                  url: data.url,
                  path: data.path,
                  status: "success",
                }
              : img,
          ),
        );
      } else {
        console.error("Failed to upload image", response_data.error);
        updateImageStatus(id, "error");
      }
    } catch (error) {
      console.error("Failed to upload image", error);
      updateImageStatus(id, "error");
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const updateImageStatus = (
    id: string,
    status: "uploading" | "success" | "error",
  ) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, status } : img)),
    );
  };

  const isAnyImageUploading = images.some((img) => img.status === "uploading");

  const removeImage = (indexToRemove: number) => {
    setImages(images.filter((_, index) => index !== indexToRemove));
  };

  const setAsPrimary = (index: number) => {
    const newImages = [...images];
    const [selectedImage] = newImages.splice(index, 1);
    newImages.unshift(selectedImage);
    setImages(newImages);
  };

  const hasPrimary = images.length > 0;

  return (
    <div
      className={`w-full h-full rounded-xl border transition-all duration-300 bg-white shadow-sm overflow-hidden font-sans ${
        hasImageError
          ? "border-red-300 ring-1 ring-red-50 shadow-red-50/50"
          : "border-gray-200"
      }`}
    >
      <input
        type="file"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileInput}
        accept="image/*"
      />

      <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50 flex justify-between items-center shrink-0">
        <h2 className="text-[14px] font-semibold text-gray-800">
          Product Images
        </h2>
        {isAnyImageUploading && (
          <span className="text-[10px] font-bold text-indigo-600 animate-pulse flex items-center gap-1">
            <Loader2 size={10} className="animate-spin" /> SYNCING...
          </span>
        )}
      </div>

      <div className="p-6">
        <div className="grid grid-cols-4 gap-4">
          {/* LEFT: Primary Image Holder */}
          <div className="col-span-2 rounded-xl border border-gray-200 p-2 bg-gray-50/30 h-[280px] group relative">
            <div className="relative overflow-hidden rounded-lg bg-gray-100 h-full flex items-center justify-center">
              {hasPrimary ? (
                <>
                  <img
                    src={images[0].url}
                    alt="Primary"
                    className={`h-full w-full object-cover transition-opacity duration-300 ${
                      images[0].status === "uploading"
                        ? "opacity-50"
                        : images[0].status === "error"
                          ? "opacity-40 grayscale"
                          : "opacity-100"
                    }`}
                  />

                  {images[0].status === "uploading" && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/40 z-10">
                      <Loader2
                        className="animate-spin text-indigo-600"
                        size={32}
                      />
                      <span className="text-[10px] font-bold text-indigo-600 mt-2">
                        UPLOADING...
                      </span>
                    </div>
                  )}

                  {images[0].status === "error" && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-50/10 z-10">
                      <button
                        onClick={() => {
                          updateImageStatus(images[0].id, "uploading");
                          uploadFile(images[0].file!, images[0].id);
                        }}
                        className="flex flex-col items-center group/retry"
                      >
                        <RefreshCcw
                          size={24}
                          className="text-red-600 group-hover/retry:rotate-180 transition-transform duration-500"
                        />
                        <span className="text-[10px] font-bold text-red-600 mt-2">
                          Retry Upload
                        </span>
                      </button>
                    </div>
                  )}

                  <span className="absolute bottom-3 left-3 rounded-md bg-gray-900/80 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-wider font-bold text-white border border-white/10 flex items-center gap-1">
                    <Star size={10} fill="currentColor" /> Primary
                  </span>

                  <button
                    onClick={() => removeImage(0)}
                    className={`absolute top-2 right-2 p-1.5 bg-white/90 rounded-md shadow-md transition-all hover:bg-red-50 hover:text-red-600 z-20 ${images[0].status === "error" ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                  >
                    <X size={16} />
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center gap-2 text-gray-400">
                  <ImageIcon size={40} strokeWidth={1.5} />
                  <span className="text-[12px] font-medium">
                    No primary image
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Secondary Previews */}
          <div className="col-span-2 h-[280px] overflow-y-auto pr-1 custom-scrollbar">
            <div className="grid grid-cols-2 gap-3">
              {images.slice(1).map((img, index) => (
                <div
                  key={img.id}
                  className="overflow-hidden rounded-lg border border-gray-200 bg-gray-100 aspect-square relative group"
                >
                  <img
                    src={img.url}
                    alt="Preview"
                    className={`h-full w-full object-cover transition-opacity duration-300 ${
                      img.status === "uploading"
                        ? "opacity-40"
                        : img.status === "error"
                          ? "opacity-30 grayscale"
                          : "opacity-100"
                    }`}
                  />

                  {/* FIXED: High Visibility Loader for Secondary Images */}
                  {img.status === "uploading" && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/60 z-10">
                      <Loader2
                        className="animate-spin text-indigo-600"
                        size={20}
                      />
                      <span className="text-[8px] font-bold text-indigo-600 mt-1">
                        UPLOADING
                      </span>
                    </div>
                  )}

                  {img.status === "error" ? (
                    <>
                      <button
                        onClick={() => {
                          updateImageStatus(img.id, "uploading");
                          uploadFile(img.file!, img.id);
                        }}
                        className="absolute inset-0 flex items-center justify-center hover:bg-red-50/20 transition-colors z-20"
                      >
                        <RefreshCcw size={18} className="text-red-500" />
                      </button>
                      <button
                        onClick={() => removeImage(index + 1)}
                        className="absolute top-1 right-1 p-1 bg-white rounded shadow-sm text-red-500 hover:text-red-700 z-30"
                      >
                        <X size={14} />
                      </button>
                    </>
                  ) : (
                    // Action Overlay (Only show if not uploading)
                    img.status !== "uploading" && (
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-20">
                        <button
                          onClick={() => setAsPrimary(index + 1)}
                          className="p-1.5 bg-white rounded shadow-sm hover:text-indigo-600 flex items-center gap-1 text-[10px] font-bold uppercase tracking-tighter"
                          title="Set as Primary"
                        >
                          <Star size={14} />
                        </button>
                        <button
                          onClick={() => removeImage(index + 1)}
                          className="p-1.5 bg-white rounded shadow-sm hover:text-red-600"
                          title="Delete"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    )
                  )}
                </div>
              ))}

              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 aspect-square hover:bg-gray-100 transition-all text-gray-400"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:bg-gray-50 hover:border-gray-300 transition-all group"
          >
            <div className="p-2 bg-gray-100 rounded-lg text-gray-500 group-hover:text-gray-700">
              <UploadCloud size={20} />
            </div>
            <div className="text-left">
              <span className="block text-[14px] font-semibold text-gray-700">
                Upload Files
              </span>
              <span className="text-[11px] text-gray-500">
                Add from your device
              </span>
            </div>
          </button>

          <button
            onClick={onGenerate}
            disabled={isAiLoading} // Disable the HTML button
            className={`flex items-center justify-center gap-3 rounded-xl border p-4 transition-all group
    ${
      isAiLoading
        ? "opacity-60 cursor-not-allowed border-gray-200 bg-gray-50" // Disabled styles
        : "border-indigo-100 bg-indigo-50/50 hover:bg-indigo-50 hover:border-indigo-200" // Active styles
    }`}
          >
            <div
              className={`p-2 rounded-lg text-white shadow-sm transition-transform 
    ${
      isAiLoading
        ? "bg-gray-400" // Gray icon box when disabled
        : "bg-indigo-600 group-hover:scale-110"
    }`}
            >
              {isAiLoading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <Sparkles size={20} />
              )}
            </div>

            <div className="text-left">
              <span
                className={`block text-[14px] font-bold leading-tight 
      ${isAiLoading ? "text-gray-500" : "text-indigo-900"}`}
              >
                {isAiLoading
                  ? "AI is Analyzing..."
                  : "Generate Data from Image"}
              </span>
              <span
                className={`text-[11px] font-medium 
      ${isAiLoading ? "text-gray-400" : "text-indigo-600"}`}
              >
                {isAiLoading
                  ? "This may take a few seconds"
                  : "AI will identify product details"}
              </span>
            </div>
          </button>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
