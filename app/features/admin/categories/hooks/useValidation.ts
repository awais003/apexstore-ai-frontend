import { useEffect, useState } from "react"
import { CategoryService } from "../services/categoryService";


export const useSlugValidation = (slug: string) => {
    const [isAvailable, setIsAvailable] = useState(true);
    const [isValidating, setIsValidating] = useState(false);

    useEffect(() => {
        if (slug.length < 3) {
            setIsAvailable(true);
            return;
        }

        // debounce timer
        const handler = setTimeout(async () => {
            setIsValidating(true);

            try {
                const exists = await CategoryService.checkSlug(slug);
                setIsAvailable(!exists);
            } catch (error) {
                setIsAvailable(true);
            } finally {
                setIsValidating(false);
            }
        }, 1000);

        return () => clearTimeout(handler);
    }, [slug]);

    return { isAvailable, isValidating };
};

export const useNameValidation = (name: string) => {
    const [isAvailable, setIsAvailable] = useState(true);
    const [isValidating, setIsValidating] = useState(false);

    useEffect(() => {
        if (name.length < 3) {
            setIsAvailable(true);
            return;
        }

        setIsAvailable(true);

        const handler = setTimeout(async () => {
            setIsValidating(true);

            try {
                const exists = await CategoryService.checkName(name);
                setIsAvailable(!exists);
            } catch (error) {
                setIsAvailable(true);
            } finally {
                setIsValidating(false);
            }
        }, 1000);

        return () => clearTimeout(handler);
    }, [name]);

    return { isAvailable, isValidating };
}