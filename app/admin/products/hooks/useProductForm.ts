"use client";

import { useState } from "react";
import axios from "@/lib/axios";
import toast from "react-hot-toast";
import type {
    ProductFormData,
    ProductImage,
    AiSuggestions,
    AvailabilityState,
    Product,
} from "../types/product.types";
import {
    validateProductForm,
    buildCreatePayload,
    buildUpdatePayload,
} from "../utils/product.utils";
import { EMPTY_FORM_DATA } from "../constants/product.constants";

interface UseProductFormOptions {
    /** Provide when editing an existing product. */
    initialProduct?: Product;
    /** Callback fired after a successful create or update. */
    onSuccess?: (mode: "create" | "update") => void;
}

/**
 * Central hook that owns all form state, AI helpers, and submit logic.
 * Both CreateProductLayout and EditProductLayout consume this hook.
 */
export function useProductForm({
    initialProduct,
    onSuccess,
}: UseProductFormOptions = {}) {
    // ─── Form Data ─────────────────────────────────────────────────────────────
    const [formData, setFormData] = useState<ProductFormData>(
        initialProduct
            ? {
                categoryId: initialProduct.category?.id.toString() ?? "",
                name: initialProduct.name,
                slug: initialProduct.slug ?? "",
                description: initialProduct.description ?? "",
                price: initialProduct.price.toString(),
                sku: initialProduct.sku,
                quantity: initialProduct.stock_quantity.toString(),
                lowStockThreshold: initialProduct.low_stock_threshold?.toString() ?? "",
                tags: initialProduct.tags ?? [],
            }
            : { ...EMPTY_FORM_DATA },
    );

    // ─── Images ────────────────────────────────────────────────────────────────
    const [images, setImages] = useState<ProductImage[]>(
        initialProduct
            ? initialProduct.images.map((img, i) => ({
                id: `existing-${i}`,
                url: img.url,
                path: img.path ?? "",
                isFeature: img.is_feature ?? false,
                status: "success" as const,
            }))
            : [],
    );

    // ─── AI ────────────────────────────────────────────────────────────────────
    const [suggestions, setSuggestions] = useState<AiSuggestions | null>(null);
    const [aiLoading, setAiLoading] = useState(false);
    const [isGeneratingAiDescription, setIsGeneratingAiDescription] =
        useState(false);
    const [isGeneratingAiTags, setIsGeneratingAiTags] = useState(false);

    // ─── UI State ──────────────────────────────────────────────────────────────
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [availability, setAvailability] = useState<AvailabilityState>({
        sku: { isUnique: true, loading: false },
        slug: { isUnique: true, loading: false },
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // ─── AI: Analyze Images ────────────────────────────────────────────────────
    const handleGetProductFromImages = async () => {
        const uploadedUrls = images
            .filter((img) => img.status === "success")
            .map((img) => img.url);

        if (uploadedUrls.length === 0) {
            toast.error("Upload images first!");
            return;
        }

        setAiLoading(true);
        try {
            const { data } = await axios.post("/admin/products/from-image", {
                image_urls: uploadedUrls,
            });
            if (data.success) {
                const d = data.data;
                setSuggestions({
                    name: d.name,
                    description: d.description,
                    tags: d.tags,
                    category: d.category,
                    attributes: d.attributes,
                    seoMetaTitle: d.seo_meta_title,
                    slug: initialProduct?.id ? null : d.slug,
                    sku: initialProduct?.id ? null : d.sku,
                });
            }
        } catch (err) {
            console.error("AI image analysis failed:", err);
            toast.error("AI image analysis failed");
        } finally {
            setAiLoading(false);
        }
    };

    // ─── AI: Apply Suggestion to Form ─────────────────────────────────────────
    const handleApplyAiData = (field: string, value: unknown) => {
        if (!value && typeof value !== "number") return;

        setFormData((prev) => {
            const updated = { ...prev };
            if (field === "name") {
                updated.name = value as string;
            } else if (field === "category" && (value as { id?: number })?.id) {
                updated.categoryId = String((value as { id: number }).id);
            } else {
                (updated as Record<string, unknown>)[field] = value;
            }
            return updated;
        });
    };

    // ─── AI: Generate Description ──────────────────────────────────────────────
    const onGenerateAiDescription = async (name: string, category: string) => {
        setIsGeneratingAiDescription(true);
        try {
            const { data } = await axios.post(
                "/admin/products/description/generate",
                { name, category },
            );
            if (data.success) {
                setSuggestions((prev) => ({
                    ...prev,
                    description: data.data.description,
                }));
            }
        } catch (err) {
            console.error("AI description generation failed:", err);
        } finally {
            setIsGeneratingAiDescription(false);
        }
    };

    // ─── AI: Generate Tags ─────────────────────────────────────────────────────
    const onGenerateAiTags = async (name: string, category: string) => {
        setIsGeneratingAiTags(true);
        try {
            const { data } = await axios.post("/admin/products/tags/generate", {
                name,
                category,
                description: formData.description,
            });
            if (data.success) {
                setSuggestions((prev) => ({ ...prev, tags: data.data.tags }));
            }
        } catch (err) {
            console.error("AI tag generation failed:", err);
        } finally {
            setIsGeneratingAiTags(false);
        }
    };

    // ─── Reset ─────────────────────────────────────────────────────────────────
    const resetForm = () => {
        setFormData({ ...EMPTY_FORM_DATA });
        setImages([]);
        setSuggestions(null);
        setErrors({});
    };

    // ─── Submit: Create ────────────────────────────────────────────────────────
    const handleCreate = async () => {
        const validationErrors = validateProductForm(
            formData,
            images,
            availability,
        );
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});

        try {
            setIsSubmitting(true);
            const { data } = await axios.post(
                "/admin/products/create",
                buildCreatePayload(formData, images),
            );
            if (data.success) {
                resetForm();
                toast.success("Product published successfully");
                onSuccess?.("create");
            }
        } catch (error: unknown) {
            const err = error as {
                parsedMessage?: string;
                isValidationError?: boolean;
                fieldErrors?: Record<string, string>;
                validationErrors?: Record<string, unknown>;
            };
            console.error("Error creating product:", err);
            toast.error(err.parsedMessage ?? "Failed to publish product");
            if (err.isValidationError && err.fieldErrors) {
                setErrors(err.fieldErrors);
                scrollToFirstError(err.validationErrors ?? {});
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    // ─── Submit: Update ────────────────────────────────────────────────────────
    const handleUpdate = async (productId: number) => {
        const validationErrors = validateProductForm(
            formData,
            images,
            availability,
        );
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});

        try {
            setIsSubmitting(true);
            const { data } = await axios.post(
                `/admin/products/update/${productId}`,
                buildUpdatePayload(formData, images),
            );
            if (data.success) {
                toast.success("Product updated successfully");
                onSuccess?.("update");
            }
        } catch (error: unknown) {
            const err = error as {
                parsedMessage?: string;
                isValidationError?: boolean;
                fieldErrors?: Record<string, string>;
                validationErrors?: Record<string, unknown>;
            };
            console.error("Error updating product:", err);
            toast.error(err.parsedMessage ?? "Failed to update product");
            if (err.isValidationError && err.fieldErrors) {
                setErrors(err.fieldErrors);
                scrollToFirstError(err.validationErrors ?? {});
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        // State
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
        // Actions
        handleCreate,
        handleUpdate,
        resetForm,
        handleGetProductFromImages,
        handleApplyAiData,
        onGenerateAiDescription,
        onGenerateAiTags,
    };
}

// ─── Internal Helpers ─────────────────────────────────────────────────────────

function scrollToFirstError(validationErrors: Record<string, unknown>) {
    const firstField = Object.keys(validationErrors)[0];
    if (!firstField) return;
    const element = document.getElementsByName(firstField)[0];
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
}
