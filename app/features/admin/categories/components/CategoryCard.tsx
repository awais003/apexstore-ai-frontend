import {
  MoreHorizontal,
  Pencil,
  Tag,
  Trash2,
  Monitor,
  Shirt,
  Home,
  ShoppingBag,
  Book,
  Utensils,
  Dumbbell,
  Gem,
  Baby,
  Car,
  Gamepad2,
  Flower2,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Category } from "../types/category.types";
import { getCategoryTheme } from "../utils/color.utils.";
import { useEffect, useRef, useState } from "react";

interface CategoryCardProps {
  category: Category;
  animDelay: number;
  menuOpen: boolean;
  onMenuToggle: () => void;
  onMenuClose: () => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function CategoryCard({
  category,
  animDelay,
  menuOpen,
  onMenuToggle,
  onMenuClose,
  onEdit,
  onDelete,
}: CategoryCardProps) {
  const theme = getCategoryTheme(category.name);

  return (
    <div
      className={`cat-card relative flex flex-col rounded-2xl border border-[#eaeaee] bg-white transition-all ${menuOpen ? "z-50" : "z-10"}`}
      style={{
        animationDelay: `${animDelay}ms`,
        boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 1px 8px rgba(0,0,0,0.03)",
      }}
    >
      {/* Card top */}
      <div className="px-5 pb-4 pt-5">
        {/* Icon */}
        <div
          className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ background: theme.bg }}
        >
          {category.image ? (
            <img
              src={category.image.url}
              alt={category.name}
              className="w-8 h-8 object-contain"
              style={{
                filter: theme.icon,
              }}
            />
          ) : (
            <Tag size={20} style={{ color: theme.icon }} strokeWidth={2.5} />
          )}
        </div>

        {/* Name + slug */}
        <div className="mb-2">
          <p className="font-heading m-0 text-[14px] font-bold leading-tight tracking-[-0.2px] text-[#0a0a0a]">
            {category.name}
          </p>
          <p className="font-body m-0 mt-0.5 font-mono text-[10.5px] text-[#a0a0ac]">
            slug: <span className="text-[#6b6b78]">{category.slug}</span>
          </p>
        </div>

        {/* Description */}
        {category.description ? (
          <p className="font-body m-0 line-clamp-2 text-[12px] leading-relaxed text-[#8a8a96]">
            {category.description}
          </p>
        ) : (
          <p className="text-[12px] text-gray-300 leading-relaxed font-body">
            No description provided for this classification.
          </p>
        )}
      </div>

      {/* Card footer */}
      <div className="mt-auto flex items-center justify-between border-t border-[#f3f3f6] px-5 py-3">
        {/* Product count badge */}
        <div
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
          /*style={{ background: category.bg, color: category.color }} */
        >
          <Tag size={10} />
          {category.productCount} Products
        </div>

        {/* More menu */}
        <div className="relative z-20">
          <button
            onClick={onMenuToggle}
            className="menu-btn flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[#b0b0bc]"
          >
            <MoreHorizontal size={15} />
          </button>

          {menuOpen && (
            <div
              className="absolute right-0 top-9 w-[140px] overflow-hidden rounded-xl border border-[#eaeaee] bg-white"
              style={{
                boxShadow:
                  "0 8px 24px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              <button
                onClick={() => onEdit(category.id)}
                className="action-item font-body flex w-full cursor-pointer items-center gap-2 border-0 bg-transparent px-3.5 py-2.5 text-left text-[12px] font-medium text-[#3a3a44]"
              >
                <Pencil size={13} className="text-[#6b6b78]" />
                Edit
              </button>
              <div className="mx-3 h-px bg-[#f0f0f4]" />
              <button
                onClick={() => onDelete(category.id)}
                className="action-item danger font-body flex w-full cursor-pointer items-center gap-2 border-0 bg-transparent px-3.5 py-2.5 text-left text-[12px] font-medium text-[#dc2626]"
              >
                <Trash2 size={13} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
