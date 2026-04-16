"use client";

import axios from "@/lib/axios";

export function useProductApi() {
    const createProduct = (payload: any) => {
        return axios.post("/admin/products/create", payload);
    };

    const updateProduct = (id: string, payload: any) => {
        return axios.put(`/admin/products/${id}`, payload);
    };

    const getProduct = (id: string) => {
        return axios.get(`/admin/products/${id}`);
    };

    return {
        createProduct,
        updateProduct,
        getProduct,
    };
}