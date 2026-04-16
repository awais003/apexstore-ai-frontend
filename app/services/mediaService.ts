import axios from "@/lib/axios";
import { AppImage } from "../types/image.types";
import { AppError } from "@/app/utils/errors";


export const MediaService = {

    mapToModel: (item: any): AppImage => ({
        path: item.path,
        url: item.url,
    }),
    uploadImage: async (file: File, type: string): Promise<AppImage> => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("type", type);

        const { data } = await axios.post("/media/upload", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });

        if (!data?.data) throw new AppError("Unable to upload image");

        return MediaService.mapToModel(data.data);
    }
}