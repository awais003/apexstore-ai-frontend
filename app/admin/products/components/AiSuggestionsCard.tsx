"use client";

import { useState } from "react";
import {
  Sparkles,
  RefreshCcw,
  Check,
  ArrowRight,
  Tag,
  Loader2,
} from "lucide-react";
import type { AiSuggestions } from "../types/product.types";

interface AiSuggestionsCardProps {
  suggestions: AiSuggestions | null;
  setSuggestions: (s: AiSuggestions | null) => void;
  onApply: (field: string, value: unknown) => void;
  isLoading: boolean;
  onRegenerate: () => void;
}

export default function AiSuggestionsCard({
  suggestions,
  setSuggestions,
  onApply,
  isLoading,
  onRegenerate,
}: AiSuggestionsCardProps) {
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  // Apply a single field and remove it from the suggestions panel
  const handleSingleApply = (field: keyof AiSuggestions, value: unknown) => {
    onApply(field, value);
    if (!suggestions) return;

    const next = { ...suggestions };
    delete next[field];
    setSuggestions(Object.keys(next).length > 0 ? next : null);
  };

  const handleApplyAll = () => {
    if (!suggestions) return;
    Object.entries(suggestions).forEach(([field, value]) =>
      onApply(field, value),
    );
    setSuggestions(null);
  };

  const statusLabel = isLoading
    ? "Analyzing..."
    : suggestions
      ? "Suggestions Ready"
      : "Ready";

  return (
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
          {statusLabel}
        </span>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-5 custom-scrollbar bg-white">
        {!suggestions && !isLoading && <EmptyState />}
        {isLoading && <LoadingState />}
        {suggestions && !isLoading && (
          <SuggestionsList
            suggestions={suggestions}
            isDescriptionExpanded={isDescriptionExpanded}
            onToggleDescription={() => setIsDescriptionExpanded((v) => !v)}
            onApply={handleSingleApply}
          />
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex gap-2 shrink-0">
        <button
          onClick={handleApplyAll}
          disabled={!suggestions}
          className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-indigo-700 shadow-sm transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Apply All <ArrowRight size={16} />
        </button>
        <button
          onClick={onRegenerate}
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

// ─── Internal Sub-components ──────────────────────────────────────────────────

function EmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-4">
      <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
        <Sparkles className="text-gray-300" size={24} />
      </div>
      <p className="text-[12px] text-gray-500 font-medium max-w-[180px]">
        Upload images and click generate to see AI suggestions.
      </p>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="h-full flex flex-col items-center justify-center space-y-3">
      <Loader2 className="animate-spin text-indigo-600" size={32} />
      <p className="text-[11px] font-bold text-indigo-600 animate-pulse uppercase">
        AI is thinking...
      </p>
    </div>
  );
}

function SuggestionsList({
  suggestions,
  isDescriptionExpanded,
  onToggleDescription,
  onApply,
}: {
  suggestions: AiSuggestions;
  isDescriptionExpanded: boolean;
  onToggleDescription: () => void;
  onApply: (field: keyof AiSuggestions, value: unknown) => void;
}) {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {suggestions.name && (
        <SuggestionRow
          label="Suggested Title"
          onApply={() => onApply("name", suggestions.name)}
        >
          <p className="text-[13px] font-semibold text-gray-800 leading-snug">
            {suggestions.name}
          </p>
        </SuggestionRow>
      )}

      {suggestions.slug && (
        <SuggestionRow
          label="Suggested URL"
          sublabel="SEO friendly product link"
          onApply={() => onApply("slug", suggestions.slug)}
        >
          <div className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 shadow-sm">
            <p className="text-[12px] leading-relaxed break-all">
              <span className="font-medium text-gray-400">/products/</span>
              <span className="font-mono font-semibold text-gray-800">
                {suggestions.slug}
              </span>
            </p>
          </div>
        </SuggestionRow>
      )}

      {suggestions.sku && (
        <SuggestionRow
          label="Suggested SKU"
          onApply={() => onApply("sku", suggestions.sku)}
        >
          <p className="text-[13px] font-mono font-bold text-indigo-900 bg-indigo-50/50 px-2 py-0.5 rounded w-fit">
            {suggestions.sku}
          </p>
        </SuggestionRow>
      )}

      {suggestions.description && (
        <div className="group rounded-lg border border-gray-100 bg-gray-50/30 p-4 hover:border-indigo-200 transition-all">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Suggested Description
              </p>
            </div>
            <button
              onClick={() => onApply("description", suggestions.description)}
              className="text-indigo-600 hover:text-indigo-800 bg-white p-1.5 rounded-md shadow-sm border border-gray-100 transition-colors"
            >
              <Check size={14} />
            </button>
          </div>
          <div
            className={`relative overflow-hidden transition-all duration-500 bg-white/50 rounded-lg p-3 border border-gray-50 ${
              isDescriptionExpanded ? "max-h-none" : "max-h-[160px]"
            }`}
          >
            <div className="whitespace-pre-line text-sm leading-7 text-gray-700">
              {suggestions.description}
            </div>
            {!isDescriptionExpanded && (
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent pointer-events-none" />
            )}
          </div>
          <button
            onClick={onToggleDescription}
            className="mt-3 w-full py-1.5 border border-dashed border-gray-200 rounded-md text-[10px] font-bold text-indigo-600 hover:bg-indigo-50/50 hover:border-indigo-200 transition-all uppercase tracking-tight flex items-center justify-center gap-1"
          >
            {isDescriptionExpanded
              ? "Collapse Content"
              : "View Full Markdown Preview"}
          </button>
        </div>
      )}

      {suggestions.category && (
        <SuggestionRow
          label="Suggested Category"
          icon={<Tag size={12} className="text-gray-400" />}
          onApply={() => onApply("category", suggestions.category)}
        >
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5 bg-white border border-indigo-100 px-2.5 py-1 rounded-md shadow-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              <span className="text-[11px] font-semibold text-gray-700">
                {suggestions.category.name}
              </span>
            </div>
          </div>
        </SuggestionRow>
      )}

      {suggestions.tags && (
        <SuggestionRow
          label="Suggested Tags"
          onApply={() => onApply("tags", suggestions.tags)}
        >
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
        </SuggestionRow>
      )}
    </div>
  );
}

/** Generic wrapper row used by most suggestion items */
function SuggestionRow({
  label,
  sublabel,
  icon,
  onApply,
  children,
}: {
  label: string;
  sublabel?: string;
  icon?: React.ReactNode;
  onApply: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="group rounded-lg border border-gray-100 bg-gray-50/30 p-3 hover:border-indigo-200 transition-all">
      <div className="flex justify-between items-center mb-1">
        <div className="flex items-center gap-1.5">
          {icon}
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              {label}
            </p>
            {sublabel && (
              <p className="text-[10px] text-gray-400">{sublabel}</p>
            )}
          </div>
        </div>
        <button
          onClick={onApply}
          className="text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          <Check size={14} />
        </button>
      </div>
      {children}
    </div>
  );
}
