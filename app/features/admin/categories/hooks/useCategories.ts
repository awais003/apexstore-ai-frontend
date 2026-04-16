
import { useEffect, useState } from "react";
import { CategoryService } from "../services/categoryService";
import { Category } from "../types/category.types";

export function useCategories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getCategories = async () => {
        setLoading(true);
        try {
            const categories = await CategoryService.getAll();
            setCategories(categories);
        } catch (error: any) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getCategories();
    }, []);

    return { categories, setCategories, loading, error, refetch: getCategories }
}