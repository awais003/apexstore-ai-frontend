import {
  MoreVertical,
  AlertCircle,
  TrendingUp,
  Eye,
  Edit3,
  ExternalLink,
  Trash2,
} from "lucide-react";
import AIScoreBadge from "./AIScoreBadge";
import { useRef, useState } from "react";
import { Product } from "../types/product.types";

interface ProductImage {
  url: string;
  is_feature: boolean;
  alt_text: string;
}

/*interface ProductRowProps {
  product: {
    id: number;
    name: string;
    sku: string;
    price: number;
    stock_quantity: number;
    inventory_velocity: string;
    ai_score: number;
    is_active: boolean;
    images: ProductImage[];
    ai_tags: string[];
  };
}*/
interface ProductRowProps {
  product: Product;
  onDelete: (productId: number) => void;
  onEdit: (productId: number) => void;
  onView: (productId: number) => void;
}

export default function ProductRow({
  product,
  onDelete,
  onEdit,
  onView,
}: ProductRowProps) {
  const featureImage =
    product.images.find((img) => img.is_feature)?.url ||
    product.images[0]?.url ||
    null;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  return (
    <tr className="hover:bg-gray-50/50 transition-colors group">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-gray-100 rounded-lg border border-gray-200 overflow-hidden shrink">
            {featureImage ? (
              <img
                src={featureImage}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-blue-50 flex items-center justify-center text-blue-300 text-[10px]">
                IMG
              </div>
            )}
          </div>
          <div>
            <p className="font-medium text-gray-900 text-sm line-clamp-1">
              {product.name}
            </p>
            <p className="text-[10px] font-mono text-gray-400 uppercase">
              {product.sku}
            </p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${product.is_active === true ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}
        >
          {product.is_active === true ? "Active" : "Inactive"}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex flex-col">
          <span className="text-sm text-gray-700 font-medium">
            {product.stock_quantity} in stock
          </span>
          {product.inventory_velocity === "high" && (
            <span className="text-[10px] text-orange-500 font-medium flex items-center gap-1">
              <TrendingUp size={10} />
              Fast Selling
            </span>
          )}
        </div>
      </td>
      <td className="px-6 py-4">
        <AIScoreBadge score={product.ai_score ?? 0.0} />
      </td>
      <td className="px-6 py-4">
        <span className="text-sm font-bold text-gray-900">
          ${product.price.toLocaleString()}
        </span>
      </td>
      {/*<td className="px-6 py-4 text-right">
        <button className="p-1.5 hover:bg-white border border-transparent hover:border-gray-200 rounded-lg transition-all text-gray-400 hover:text-gray-600">
          <MoreVertical size={16} />
        </button>
      </td> */}

      {/* overflow menu */}
      <td className="px-6 py-4 text-right">
        <div className="relative inline-block text-left" ref={menuRef}>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`p-1.5 rounded-lg transition-all border ${
              isMenuOpen
                ? "bg-white border-gray-200 text-blue-600 shadow-sm"
                : "border-transparent text-gray-400 hover:text-gray-600 hover:bg-white hover:border-gray-200"
            }`}
          >
            <MoreVertical size={16} />
          </button>

          {isMenuOpen && (
            <div
              className="absolute right-0 mt-2 w-[180px] bg-white border border-gray-200 rounded-xl shadow-2xl z-[100] py-1.5 overflow-hidden animate-in fade-in zoom-in duration-100 origin-top-right"
              style={{ minWidth: "max-content" }} // Ensures text never wraps
            >
              {/* View Details */}
              <button
                onClick={() => {
                  onView(product.id);
                  setIsMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors whitespace-nowrap"
              >
                <Eye size={16} className="shrink-0" />
                <span>View Details</span>
              </button>

              {/* Edit Product */}
              <button
                onClick={() => {
                  onEdit(product.id);
                  setIsMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors whitespace-nowrap"
              >
                <Edit3 size={16} className="shrink-0" />
                <span>Edit Product</span>
              </button>

              <div className="h-px bg-gray-100 my-1 mx-2" />

              {/* Delete - Red Action */}
              <button
                onClick={() => {
                  onDelete(product.id);
                  setIsMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors whitespace-nowrap"
              >
                <Trash2 size={16} className="shrink-0" />
                <span>Delete Product</span>
              </button>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}
