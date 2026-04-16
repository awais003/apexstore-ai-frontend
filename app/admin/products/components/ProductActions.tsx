"use client";
import { useState, useRef, useEffect } from "react";
import { MoreVertical, Eye, Edit3, Trash2 } from "lucide-react";
import { ExistingProduct } from "..";
import { useRouter } from "next/navigation";

interface ProductActionsProps {
  product: ExistingProduct;
  onDelete: (id: number) => void;
  onEdit: (product: ExistingProduct) => void;
  onView: (product: ExistingProduct) => void;
}

export default function ProductActions({
  product,
  onDelete,
  onEdit,
  onView,
}: ProductActionsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const router = useRouter();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
      >
        <MoreVertical size={18} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 z-50 py-1 overflow-hidden animate-in fade-in zoom-in duration-75">
          <button
            onClick={() => {
              onView(product);
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            <Eye size={16} /> View Details
          </button>
          <button
            onClick={() => {
              onEdit(product);
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            <Edit3 size={16} /> Edit Product
          </button>
          <div className="border-t border-gray-100 my-1"></div>
          <button
            onClick={() => {
              onDelete(product.id);
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
          >
            <Trash2 size={16} /> Delete Product
          </button>
        </div>
      )}
    </div>
  );
}
