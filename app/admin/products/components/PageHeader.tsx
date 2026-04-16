"use client";

import { Loader2 } from "lucide-react";

interface PageHeaderProps {
  title: string;
  isSubmitting: boolean;
  isAiLoading: boolean;
  isAvailabilityLoading: boolean;
  submitLabel: string;
  submittingLabel: string;
  onSaveDraft?: () => void;
  onSubmit: () => void;
}

/**
 * Sticky top header shared by CreateProductLayout and EditProductLayout.
 */
export default function PageHeader({
  title,
  isSubmitting,
  isAiLoading,
  isAvailabilityLoading,
  submitLabel,
  submittingLabel,
  onSaveDraft,
  onSubmit,
}: PageHeaderProps) {
  const isDisabled = isSubmitting || isAiLoading || isAvailabilityLoading;

  return (
    <header className="sticky top-0 z-50 shrink-0 border-b border-gray-200 bg-white px-6 py-4">
      <div className="mx-auto max-w-7xl flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>

        <div className="flex items-center gap-3">
          {onSaveDraft && (
            <button
              onClick={onSaveDraft}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Save Draft
            </button>
          )}

          <button
            onClick={onSubmit}
            disabled={isDisabled}
            className={`relative flex items-center justify-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold transition-all duration-200 ${
              isSubmitting
                ? "bg-blue-400 cursor-not-allowed text-white/90"
                : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>{submittingLabel}</span>
              </>
            ) : (
              <span>{submitLabel}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
