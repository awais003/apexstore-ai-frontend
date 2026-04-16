"use client";

import { X, Sparkles, Loader2, PackagePlus, CheckCircle2 } from "lucide-react";
import { useProductForm } from "../hooks/useProductForm";
import ProductImagesCard from "../components/ProductImagesCard";
import AiSuggestionsCard from "../components/AiSuggestionsCard";
import ProductInformationCard from "../components/ProductInformationCard";

interface CreateProductOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateProductOverlay({
  isOpen,
  onClose,
  onSuccess,
}: CreateProductOverlayProps) {
  const {
    formData,
    setFormData,
    images,
    setImages,
    suggestions,
    setSuggestions,
    errors,
    availability,
    setAvailability,
    isSubmitting,
    aiLoading,
    isGeneratingAiDescription,
    isGeneratingAiTags,
    handleCreate,
    handleGetProductFromImages,
    handleApplyAiData,
    onGenerateAiDescription,
    onGenerateAiTags,
  } = useProductForm({
    onSuccess: (mode) => {
      if (mode === "create") {
        onSuccess();
      }
    },
  });

  if (!isOpen) return null;

  return (
    <>
      {/* Root */}
      <div className="font-dm fixed inset-0 z-[100] overflow-y-auto overflow-x-hidden">
        {/* Backdrop */}
        <div
          className="animate-backdrop fixed inset-0 bg-[#080a12]/[0.72] backdrop-blur-[12px]"
          onClick={onClose}
        />

        {/* Centering shell */}
        <div className="flex min-h-full items-start justify-center p-4 pt-[3vh] md:p-6 md:pt-[4vh]">
          {/* ── Panel — max-w-[1200px], full 92vh ───────────────────────── */}
          <div
            className="animate-panel relative flex w-full max-w-[1200px] flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-white"
            style={{
              height: "92vh",
              boxShadow:
                "0 32px 80px -12px rgba(0,0,0,0.28), 0 8px 24px -4px rgba(0,0,0,0.12)",
            }}
          >
            {/* ── Header ──────────────────────────────────────────────────── */}
            <header className="sticky top-0 z-20 shrink-0 border-b border-[#efefef] bg-white">
              <div className="flex items-center gap-3 px-6 py-4">
                {/* Icon */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0a0a0a] text-white">
                  <PackagePlus size={17} />
                </div>

                {/* Title + subtitle */}
                <div className="shrink-0">
                  <p className="font-syne m-0 text-[13.5px] font-bold leading-tight tracking-[-0.2px] text-[#0a0a0a]">
                    New Product
                  </p>
                  <p className="m-0 text-[11px] leading-none tracking-[0.1px] text-[#a0a0ac]">
                    ApexStore Inventory
                  </p>
                </div>

                {/* Vertical rule */}
                <div className="mx-1 h-6 w-px shrink-0 bg-[#e8e8ec]" />

                {/* Step pills */}
                <div className="flex shrink-0 items-center gap-1">
                  <span className="flex items-center gap-1 rounded-full bg-[#edfaf3] px-2.5 py-1 text-[10.5px] font-semibold text-[#16a34a]">
                    <CheckCircle2 size={10} />
                    Media
                  </span>
                  <span className="h-px w-3 bg-[#e0e0e6]" />
                  <span className="flex items-center gap-1 rounded-full bg-[#0a0a0a] px-2.5 py-1 text-[10.5px] font-semibold text-white">
                    <span className="h-[3.5px] w-[3.5px] rounded-full bg-white/60" />
                    Details
                  </span>
                  <span className="h-px w-3 bg-[#e0e0e6]" />
                  <span className="flex items-center gap-1 rounded-full bg-[#f3f3f6] px-2.5 py-1 text-[10.5px] font-semibold text-[#a0a0ac]">
                    <span className="h-[3.5px] w-[3.5px] rounded-full bg-[#a0a0ac]/60" />
                    Publish
                  </span>
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Right actions */}
                <div className="flex shrink-0 items-center gap-2">
                  {/* Cancel */}
                  <button
                    onClick={onClose}
                    className="btn-cancel font-dm cursor-pointer rounded-[9px] border border-[#e8e8ec] bg-transparent px-4 py-[7px] text-[12.5px] font-medium leading-none text-[#6b6b78] transition-all duration-[180ms]"
                  >
                    Cancel
                  </button>

                  {/* Publish */}
                  <button
                    onClick={handleCreate}
                    disabled={isSubmitting}
                    className="btn-publish font-syne flex cursor-pointer items-center gap-1.5 rounded-[9px] border-0 bg-[#0a0a0a] px-5 py-[7px] text-[12.5px] font-bold leading-none tracking-[0.1px] text-white"
                    style={{
                      boxShadow:
                        "0 2px 8px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.08)",
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={12} className="animate-spin" />
                        Publishing…
                      </>
                    ) : (
                      "Publish"
                    )}
                  </button>

                  {/* Divider */}
                  <div className="mx-0.5 h-5 w-px bg-[#e8e8ec]" />

                  {/* Close */}
                  <button
                    onClick={onClose}
                    className="btn-close flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[#b0b0bc]"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
            </header>

            {/* ── Scrollable body — fills remaining height ─────────────────── */}
            <main className="overlay-scroll flex-1 overflow-y-auto bg-[#f7f7fa]">
              <div className="flex flex-col gap-5 px-6 pb-20 pt-6">
                {/* Section: Media & AI */}
                <div>
                  <div className="grid grid-cols-1 gap-4 xl:grid-cols-[2fr_1fr]">
                    <div className="overflow-hidden rounded-2xl border border-[#eaeaee] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                      <ProductImagesCard
                        images={images}
                        setImages={setImages}
                        onGenerate={handleGetProductFromImages}
                        isAiLoading={aiLoading}
                        errors={errors}
                      />
                    </div>
                    <div className="sticky top-0 overflow-hidden rounded-2xl border border-[#eaeaee] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                      <AiSuggestionsCard
                        suggestions={suggestions}
                        setSuggestions={setSuggestions}
                        isLoading={aiLoading}
                        onApply={handleApplyAiData}
                        onRegenerate={handleGetProductFromImages}
                      />
                    </div>
                  </div>
                </div>

                {/* Section: Product Information */}
                <div>
                  <div className="overflow-hidden rounded-2xl border border-[#eaeaee] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                    <ProductInformationCard
                      formData={formData}
                      setFormData={setFormData}
                      isGeneratingAiDescription={isGeneratingAiDescription}
                      isGeneratingAiTags={isGeneratingAiTags}
                      onGenerateAiDescription={onGenerateAiDescription}
                      onGenerateAiTags={onGenerateAiTags}
                      errors={errors}
                      onAvailabilityChange={setAvailability}
                    />
                  </div>
                </div>
              </div>
            </main>

            {/* AI thinking badge */}
            {aiLoading && (
              <div
                className="animate-float font-syne absolute bottom-6 right-6 z-30 flex items-center gap-1.5 rounded-full bg-[#0a0a0a] px-4 py-2 text-[11.5px] font-bold tracking-[0.3px] text-white"
                style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
              >
                <span className="animate-ai-pulse h-[6px] w-[6px] rounded-full bg-[#4ade80]" />
                <Sparkles size={12} />
                AI is analyzing…
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
