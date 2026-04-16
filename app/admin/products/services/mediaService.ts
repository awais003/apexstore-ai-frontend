// src/app/admin/products/services/mediaService.ts
import axios from "@/lib/axios";

export const uploadProductImage = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", "product");

    const response = await axios.post("/media/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
};