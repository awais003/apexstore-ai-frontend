import React, { useState } from "react";
import { Category, CategoryFormData, CategoryFormImage } from "../types/category.types";
import { useNameValidation, useSlugValidation } from "./useValidation";
import { buildCreatePayload, buildUpdatePayload, slugify } from "../utils/category.utils";
import { MediaService } from "@/app/services/mediaService";
import { Preahvihear } from "next/font/google";
import toast from "react-hot-toast";
import { AppError } from "@/app/utils/errors";
import { CategoryService } from "../services/categoryService";


export const useCategoryForm = (initialData?: Category) => {
    const isEditMode = !!initialData;

    const [formData, setFormData] = useState<CategoryFormData>({
        name: initialData?.name || "",
        slug: initialData?.slug || "",
        description: initialData?.description || "",
    });
    const [image, setImage] = useState<CategoryFormImage | null>(initialData?.image ? {
        id: String(initialData.id),
        url: initialData.image.url,
        path: initialData.image.path,
        status: "success",
        file: undefined,
    } : null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const {
        isAvailable: rawNameAvailable,
        isValidating: isNameValidating
    } = useNameValidation(formData.name);
    const {
        isAvailable: rawSlugAvailable,
        isValidating: isSlugValidating
    } = useSlugValidation(formData.slug);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const isNameAvailable = isEditMode && formData.name === initialData.name
        ? true
        : rawNameAvailable;

    const isSlugAvailable = isEditMode && formData.slug === initialData.slug
        ? true
        : rawSlugAvailable;

    // handle input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => {
            const nextState = { ...prev, [name]: value }
            if (name == "name" && !isEditMode) {
                nextState.slug = slugify(value);
            }

            return nextState;
        });
    };

    // handle image upload
    const handleImageUpload = async (file: File) => {
        const tempId = Math.random().toString(36).substring(7);
        setImage({
            id: tempId,
            url: URL.createObjectURL(file),
            file: file,
            path: "",
            status: "uploading",
        });

        try {
            const imgData = await MediaService.uploadImage(file, "category");
            setImage({
                id: tempId,
                url: imgData.url,
                path: imgData.path,
                status: "success",
            });
        } catch (error: any) {
            setImage((prev) => (prev ? { ...prev, status: "error" } : null));
        }
    };

    // validate form
    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.name) {
            newErrors.name = "Name required"
        } else if (!isNameAvailable) {
            newErrors.name = "Not available"
        }

        if (!isEditMode) {
            if (!formData.slug) {
                newErrors.slug = "Slug required";
            } else if (!isSlugAvailable) {
                newErrors.slug = "Not available";
            }
        }

        if (image?.status !== "success") {
            newErrors.image = "Image required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    // submit form
    const submitForm = async (onSuccess: (data: Category) => void) => {
        if (!validateForm()) return;

        setIsSubmitting(true);
        try {
            const payload = isEditMode
                ? buildUpdatePayload(formData, image!)
                : buildCreatePayload(formData, image!);

            const data = isEditMode
                ? await CategoryService.update(initialData!.id, payload)
                : await CategoryService.create(payload);

            toast.success(`Category ${isEditMode ? 'updated' : 'created'}!`);
            onSuccess(data);
            if (!isEditMode) resetForm();
        } catch (error: any) {
            if (error.validationError) setErrors(error.fieldErrors);
            else toast.error(error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    // reset form
    const resetForm = () => {
        setFormData({
            name: "",
            slug: "",
            description: "",
        });
        setImage(null);
        setErrors({});
    };

    return {
        formData,
        image,
        errors,
        isSubmitting,
        isEditMode,
        isNameValidating,
        isSlugValidating,
        isNameAvailable,
        isSlugAvailable,
        handleInputChange,
        handleImageUpload,
        submitForm,
        resetForm,
        setFormData,
    };
};