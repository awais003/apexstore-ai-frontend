"use client";

import {
  Sparkles,
  RefreshCcw,
  Check,
  ArrowRight,
  Tag,
  Loader2,
} from "lucide-react";
import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";

interface AiSuggestionsProps {
  suggestions: Suggestions | null;
  setSuggestions: (s: Suggestions | null) => void;
  onApply: (field: string, value: any) => void;
  isLoading: boolean;
  onRegenerate: () => void;
}

interface Category {
  id: number;
  name: string;
}

export interface Suggestions {
  name?: string;
  description?: string;
  tags?: string[];
  category?: Category;
  attributes?: Record<string, any>;
  seoMetaTitle?: string;
  slug?: string;
  sku?: string;
}

export default function AiSuggestionsCard({
  suggestions,
  setSuggestions,
  onApply,
  isLoading,
  onRegenerate,
}: AiSuggestionsProps) {
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  // --- Logic: Apply Single Field ---
  const handleSingleApply = (field: keyof Suggestions, value: any) => {
    onApply(field, value);

    // Remove only this field from the suggestions UI
    if (suggestions) {
      const newSuggestions = { ...suggestions };
      delete newSuggestions[field];
      // If no suggestions left, set to null
      setSuggestions(
        Object.keys(newSuggestions).length > 0 ? newSuggestions : null,
      );
    }
  };

  // --- Logic: Apply All ---
  const handleApplyAll = () => {
    if (!suggestions) return;

    // Iterate through all available keys and apply them
    Object.entries(suggestions).forEach(([field, value]) => {
      onApply(field, value);
    });

    // Clear the entire window
    setSuggestions(null);
  };

  return (
    /* h-full tells it to fill the grid cell, max-h-[465px] matches the Image card's height */
    <div className="w-full h-full max-h-[485px] rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden font-sans flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-1 bg-indigo-100 rounded text-indigo-600">
            <Sparkles size={16} />
          </div>
          <h2 className="text-[14px] font-semibold text-gray-800">
            AI Suggestions
          </h2>
        </div>
        <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 uppercase tracking-tight">
          {isLoading
            ? "Analyzing..."
            : suggestions
              ? "Suggestions Ready"
              : "Ready"}
        </span>
      </div>

      {/* Main Content Area - min-h-0 is CRITICAL for flex-scroll to work */}
      <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-5 custom-scrollbar bg-white">
        {!suggestions && !isLoading && (
          <div className="h-full flex flex-col items-center justify-center text-center p-4">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
              <Sparkles className="text-gray-300" size={24} />
            </div>
            <p className="text-[12px] text-gray-500 font-medium max-w-[180px]">
              Upload images and click generate to see AI suggestions.
            </p>
          </div>
        )}

        {isLoading && (
          <div className="h-full flex flex-col items-center justify-center space-y-3">
            <Loader2 className="animate-spin text-indigo-600" size={32} />
            <p className="text-[11px] font-bold text-indigo-600 animate-pulse uppercase">
              AI is thinking...
            </p>
          </div>
        )}

        {suggestions && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* Suggested name */}
            {suggestions.name && (
              <div className="group rounded-lg border border-gray-100 bg-gray-50/30 p-3 hover:border-indigo-200 transition-all">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Suggested Title
                  </p>
                  <button
                    onClick={() => handleSingleApply("name", suggestions.name)}
                    className="text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    <Check size={14} />
                  </button>
                </div>
                <p className="text-[13px] font-semibold text-gray-800 leading-snug">
                  {suggestions.name}
                </p>
              </div>
            )}

            {/* Suggested Slug */}
            {suggestions?.slug && (
              <div className="group rounded-lg border border-gray-100 bg-gray-50/30 p-3 hover:border-indigo-200 transition-all">
                {/* Header */}
                <div className="flex justify-between items-center mb-2">
                  <div className="flex flex-col">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Suggested URL
                    </p>
                    <p className="text-[10px] text-gray-400">
                      SEO friendly product link
                    </p>
                  </div>

                  <button
                    onClick={() => handleSingleApply("slug", suggestions.slug)}
                    className="text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    <Check size={14} />
                  </button>
                </div>

                {/* URL Preview */}
                <div className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 shadow-sm">
                  <p className="text-[12px] leading-relaxed break-all">
                    <span className="font-medium text-gray-400">
                      /products/
                    </span>
                    <span className="font-mono font-semibold text-gray-800">
                      {suggestions.slug}
                    </span>
                  </p>
                </div>
              </div>
            )}

            {/* Suggested SKU */}
            {suggestions?.sku && (
              <div className="group rounded-lg border border-gray-100 bg-gray-50/30 p-3 hover:border-indigo-200 transition-all">
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-1.5">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Suggested SKU
                    </p>
                  </div>
                  <button
                    onClick={() => handleSingleApply("sku", suggestions.sku)}
                    className="text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    <Check size={14} />
                  </button>
                </div>
                <p className="text-[13px] font-mono font-bold text-indigo-900 bg-indigo-50/50 px-2 py-0.5 rounded w-fit">
                  {suggestions.sku}
                </p>
              </div>
            )}

            {/* Suggested Description */}
            {suggestions?.description && (
              <div className="group rounded-lg border border-gray-100 bg-gray-50/30 p-4 hover:border-indigo-200 transition-all">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Suggested Description
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      handleSingleApply("description", suggestions.description)
                    }
                    className="text-indigo-600 hover:text-indigo-800 bg-white p-1.5 rounded-md shadow-sm border border-gray-100 transition-colors"
                  >
                    <Check size={14} />
                  </button>
                </div>

                {/* Markdown Container with Tailwind Prose for Beauty */}
                <div
                  className={`relative overflow-hidden transition-all duration-500 bg-white/50 rounded-lg p-3 border border-gray-50 ${
                    isDescriptionExpanded ? "max-h-none" : "max-h-[160px]"
                  }`}
                  data-color-mode="light"
                >
                  <div className="whitespace-pre-line text-sm leading-7 text-gray-700">
                    {suggestions.description}
                  </div>

                  {/* Elegant Fade Gradient */}
                  {!isDescriptionExpanded && (
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent pointer-events-none" />
                  )}
                </div>

                {/* Interactive Toggle */}
                <button
                  onClick={() =>
                    setIsDescriptionExpanded(!isDescriptionExpanded)
                  }
                  className="mt-3 w-full py-1.5 border border-dashed border-gray-200 rounded-md text-[10px] font-bold text-indigo-600 hover:bg-indigo-50/50 hover:border-indigo-200 transition-all uppercase tracking-tight flex items-center justify-center gap-1"
                >
                  {isDescriptionExpanded
                    ? "Collapse Content"
                    : "View Full Markdown Preview"}
                </button>
              </div>
            )}

            {/* Suggested Categories */}
            {suggestions?.category && (
              <div className="group rounded-lg border border-gray-100 bg-gray-50/30 p-3 hover:border-indigo-200 transition-all">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-1.5">
                    <Tag size={12} className="text-gray-400" />
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Suggested Category
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      handleSingleApply("category", suggestions.category)
                    }
                    className="text-indigo-600 hover:text-indigo-800 transition-colors"
                    title="Apply Category"
                  >
                    <Check size={14} />
                  </button>
                </div>

                {/* Displaying single category as a prominent badge */}
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-1.5 bg-white border border-indigo-100 px-2.5 py-1 rounded-md shadow-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    <span className="text-[11px] font-semibold text-gray-700">
                      {suggestions.category.name}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Suggested Tags */}
            {suggestions.tags && (
              <div className="group rounded-lg border border-gray-100 bg-gray-50/30 p-3 hover:border-indigo-200 transition-all">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Suggested Tags
                  </p>
                  <button
                    onClick={() => handleSingleApply("tags", suggestions.tags)}
                    className="text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    <Check size={14} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 bg-white border border-gray-200 px-2 py-0.5 rounded text-[10px] text-gray-600 font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex gap-2 shrink-0">
        <button
          onClick={() => handleApplyAll()}
          className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-indigo-700 shadow-sm transition-all active:scale-[0.98]"
        >
          Apply All <ArrowRight size={16} />
        </button>
        <button
          onClick={() => onRegenerate}
          title="Regenerate"
          className="flex items-center justify-center w-11 h-10 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 transition-all"
        >
          <RefreshCcw size={16} />
        </button>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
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
