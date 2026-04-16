/*import { useState } from "react"
import { debounce } from "lodash"
import axios from "@/lib/axios";

export const useProductValidation = () => {
    const [availability, setAvailability] = useState({
        slug: { loading: false, isUnique: true },
        sku: { loading: false, isUnique: true }
    });

    const validateField = debounce(async (type, value) => {
        if (!value) return;

        setAvailability(prev => ({ ...prev, [type]: { ...prev[type], loading: true } }));

        try {
            const endpoint = type === "sku" ? "/admin/products/check-sku" : "/admin/products/check-slug"
            const response = await axios.get(endpoint, {
                params: {
                    [type]: value
                }
            })
            if (response.data?.success) {
                const data = response.data.data
                setAvailability(prev => ({
                    ...prev,
                    [type]: { loading: false, isUnique: !data.exists }
                }));
            } else {
                setAvailability(prev => ({
                    ...prev,
                    [type]: { loading: false, isUnique: true }
                }));
            }
        } catch (error) {
            console.error("Validation error", error);
            setAvailability(prev => ({
                ...prev,
                [type]: { loading: false, isUnique: true }
            }));
        }
    }, 1000);

    return { availability, validateField };
};*/

"use client";

import { useState } from "react";
import axios from "@/lib/axios";
import type { AvailabilityState } from "../types/product.types";

/**
 * Debounced uniqueness checks for SKU and slug fields.
 * Pass `currentProductId` when editing so the product's own values
 * don't trigger a "not unique" error.
 */
export function useProductValidation(currentProductId?: number) {
  const [availability, setAvailability] = useState<AvailabilityState>({
    sku: { isUnique: true, loading: false },
    slug: { isUnique: true, loading: false },
  });

  const validateField = async (
    field: "sku" | "slug",
    value: string,
  ): Promise<void> => {
    if (!value) return;

    setAvailability((prev) => ({
      ...prev,
      [field]: { ...prev[field], loading: true },
    }));

    try {
      const params: Record<string, string | number> = { [field]: value };
      if (currentProductId) params.exclude_id = currentProductId;

      const response = await axios.get(`/admin/products/${field === "sku" ? "check-sku" : "check-slug"}`, {
        params,
      });

      setAvailability((prev) => ({
        ...prev,
        [field]: {
          isUnique: !response.data.data?.exists,
          loading: false,
        },
      }));
    } catch {
      // Fail open — don't block submission on network error
      setAvailability((prev) => ({
        ...prev,
        [field]: { isUnique: true, loading: false },
      }));
    }
  };

  const resetAvailability = () => {
    setAvailability({
      sku: { isUnique: true, loading: false },
      slug: { isUnique: true, loading: false },
    });
  };

  return { availability, validateField, resetAvailability };
}
