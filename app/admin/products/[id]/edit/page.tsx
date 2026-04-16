"use client";
import EditProductLayout from "../../EditProductLayout";
import { useRouter, useParams } from "next/navigation";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams(); // To get the [id] from the URL
  return (
    <EditProductLayout
      productId={Number(params.id)}
      onSuccess={() => router.push("/admin/products")}
    />
  );
}
