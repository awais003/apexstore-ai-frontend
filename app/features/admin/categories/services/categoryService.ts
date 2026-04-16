import axios from "@/lib/axios";
import { Category, CategoryCreateInput, CategoryUpdateInput } from "../types/category.types";
import { AppError } from "@/app/utils/errors";

export async function fetchCategories(): Promise<Category[]> {
    try {
        const response = await axios.get("/admin/categories/all");
        if (response.data.success) {
            const data = response.data.data;
            const categories: Category[] = data.categories.map((item: any) => ({
                ...item,
                productCount: item.product_count,
                image: item.image ? {
                    path: item.image.path,
                    url: item.image.url,
                } : undefined
            }));
            return categories;
        } else {
            const error = response.data.error;
            throw new Error(error.message);
        }
    } catch (error) {
        const err = error as {
            parsedMessage?: string;
        };
        console.error("Error creating product:", err);
        throw new Error(err.parsedMessage ?? "Failed to get data");
    }
}

export const CategoryService = {
    mapToModel: (item: any): Category => ({
        id: item.id,
        name: item.name,
        slug: item.slug,
        description: item.description,
        productCount: item.product_count,
        image: item.image ? {
            path: item.image.path,
            url: item.image.url,
        } : undefined
    }),

    getAll: async (): Promise<Category[]> => {
        const { data } = await axios.get("/admin/categories/all");
        const categories = data.data?.categories || [];
        return categories.map((cat: any) => CategoryService.mapToModel(cat));
    },

    getById: async (id: number): Promise<Category> => {
        const { data } = await axios.get(`/admin/categories/${id}`);

        if (!data.data) throw new AppError("Category not found");

        return CategoryService.mapToModel(data.data);
    },

    create: async (input: any): Promise<Category> => {
        const { data } = await axios.post("/admin/categories/create", input);

        if (!data?.data) throw new AppError("Failed to create category, no data returned from server");

        return CategoryService.mapToModel(data.data);
    },

    update: async (id: number, input: any): Promise<Category> => {
        const { data } = await axios.post(`/admin/categories/update/${id}`, input);

        if (!data?.data) throw new AppError("Failed to update category, no data returned from server")

        return CategoryService.mapToModel(data.data);
    },

    checkName: async (name: string): Promise<boolean> => {
        const { data } = await axios.get("/admin/categories/check-name", {
            params: { name }
        })

        if (!data?.data?.exists) throw new AppError("Unable to check category name, try again");

        return data.data.exists;
    },

    checkSlug: async (slug: string): Promise<boolean> => {
        const { data } = await axios.get("/admin/categories/check-slug", {
            params: { slug }
        });

        if (!data?.data?.exists) throw new AppError("Unable to check category slug, try again");

        return data.data.exists;
    },

    delete: async (id: number): Promise<string> => {
        const { data } = await axios.delete(`/admin/categories/delete/${id}`);
        if (!data?.data) throw new AppError("Unable to delete category");

        return data.data.message
    }
}