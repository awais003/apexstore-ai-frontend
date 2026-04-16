"use client";
import {
  Plus,
  Search,
  Filter,
  Sparkles,
  ArrowUpRight,
  MoreVertical,
  AlertCircle,
  BrainCircuit,
} from "lucide-react";
import ProductTable from "./components/ProductTable";
import { useEffect, useState } from "react";
import axios from "@/lib/axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import CreateProductOverlay from "./components/CreateProductOverlay";
import EditProductOverlay from "./components/EditProductOverlay";

export default function ProductsPage() {
  const [productsData, setProductsData] = useState({ items: [], count: 0 });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const pageSize = 10;
  const router = useRouter();
  const [selectedProductId, setSelectedProductId] = useState<number>(0);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        `/admin/products/all?page=${currentPage}&page_size=${pageSize}`,
      );
      const responseData = response.data;
      setProductsData(responseData);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage, pageSize]);

  const handleOnDelete = async (productId: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      const response = await axios.delete(
        `/admin/products/delete/${productId}`,
      );

      if (response.data.success) {
        // 2. Update UI state without a full page reload
        setProductsData((prev) => ({
          ...prev, // Keep the rest of the state
          count: prev.count - 1, // Decrement the total count
          items: prev.items.filter((item: any) => item.id !== productId), // Filter the array
        }));
        toast.success("Product deleted successfully");
      } else {
        toast.error("Failed to delete product");
      }
    } catch (error) {
      console.error("Delete Error:", error);
      toast.error("An error occurred while deleting.");
    }
  };

  const handleOnEdit = (productId: number) => {
    setSelectedProductId(productId);
    setIsEditOpen(true);
  };

  const handleCloseEdit = () => {
    setIsEditOpen(false);
    setSelectedProductId(0);
  };

  const handleSuccessEdit = () => {
    setIsEditOpen(false);
    setSelectedProductId(0);
    fetchProducts();
  };

  const handleOnView = async (productId: number) => {};

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Product Catalog</h1>
          <p className="text-sm text-gray-500">
            Manage your inventory and AI-generated content
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-all font-medium text-sm">
            <Sparkles size={18} />
            AI Bulk Optimize
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium text-sm"
            onClick={() => setIsAddOpen(true)}
          >
            <Plus size={18} />
            Add Product
          </button>
        </div>
      </div>

      {/* AI Insights ribbon */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-4 text-white flex justify-between items-center shadow-lg shadow-blue-100">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <BrainCircuit size={24} />
          </div>
          <div>
            <p className="font-medium text-blue-50/80 text-sm">
              AI Inventory Agent
            </p>
            <p className="text-lg font-semibold">
              12 products needs description updates for SEO improvements.
            </p>
          </div>
        </div>
        <button className="px-4 py-2 bg-white text-blue-600 rounded-lg text-sm font-bold hover:to-blue-50">
          Review All
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex gap-3 bg-white items-center p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex grow relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search products semantically... (e.g. 'High margin electronics')"
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
          <Filter size={18} />
          Filters
        </button>
      </div>

      {/* Products Table */}
      <ProductTable
        data={productsData}
        isLoading={loading}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        onDelete={handleOnDelete}
        onEdit={handleOnEdit}
        onView={handleOnView}
      />

      <CreateProductOverlay
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSuccess={() => {
          fetchProducts();
        }}
      />
      <EditProductOverlay
        isOpen={isEditOpen}
        productId={selectedProductId}
        onClose={() => handleCloseEdit()}
        onSuccess={() => handleSuccessEdit()}
      />
    </div>
  );
}
