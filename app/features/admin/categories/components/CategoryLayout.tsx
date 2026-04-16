"use client";

import { useMemo, useState } from "react";
import {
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
  MoreHorizontal,
  Plus,
  Search,
  SlidersHorizontal,
  Pencil,
  Trash2,
  Tag,
  TrendingUp,
} from "lucide-react";
import { useCategories } from "../hooks/useCategories";
import CategoryGrid from "./CategoryGrid";
import CreateCategoryOverlay from "./CreateCategoryOverlay";
import EditCategoryOverlay from "./EditCategoryOverlay";
import { CategoryService } from "../services/categoryService";
import toast from "react-hot-toast";
import { AppError } from "@/app/utils/errors";
import Swal from "sweetalert2";
import ConfirmationDialog from "@/components/ConfirmationDialog";

export default function CategoryLayout() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState<number | null>(null);
  const { categories, setCategories, loading, error, refetch } =
    useCategories();
  const [showCreateOverlay, setShowCreateOverlay] = useState(false);
  const [showEditOverlay, setShowEditOverlay] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<number>(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredCategories = useMemo(() => {
    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(search.toLowerCase()) ||
        category.slug.toLowerCase().includes(search.toLowerCase()),
    );
  }, [categories, search]);

  const handleEdit = (id: number) => {
    if (id > 0) {
      setEditingCategoryId(id);
      setShowEditOverlay(true);
      setMenuOpen(null);
    }
  };

  const handleDelete = (id: number) => {
    ConfirmationDialog.show("Are you sure?", async () => {
      if (id > 0) {
        setMenuOpen(null);
        setIsDeleting(true);
        try {
          const message = await CategoryService.delete(id);
          setCategories((prev) =>
            prev.filter((category) => category.id !== id),
          );
          toast.success(message);
        } catch (error: any) {
          toast.error(error.message);
        } finally {
          setIsDeleting(false);
        }
      }
    });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=swap');

.font-heading { font-family: 'Inter', sans-serif; }
.font-body { font-family: 'Inter', sans-serif; }

        .cat-card {
          transition: box-shadow 220ms ease, transform 220ms ease;
        }
        .cat-card:hover {
          box-shadow: 0 8px 32px rgba(0,0,0,0.09), 0 2px 8px rgba(0,0,0,0.05);
          transform: translateY(-2px);
        }

        .menu-btn { transition: background 160ms ease, color 160ms ease; }
        .menu-btn:hover { background: #f3f3f6; }

        .action-item { transition: background 140ms ease; }
        .action-item:hover { background: #f7f7fa; }
        .action-item.danger:hover { background: #fef2f2; }

        .add-btn { transition: all 180ms ease; }
        .add-btn:hover { background: #1a1a2e !important; transform: translateY(-1px); }

        .search-wrap:focus-within { border-color: #0a0a0a !important; box-shadow: 0 0 0 3px rgba(10,10,10,0.06); }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .cat-card { animation: fadeUp 300ms ease both; }
      `}</style>

      <div className="font-body bg-[#f7f7fa]">
        {/* ── Page header ─────────────────────────────────────────────────── */}
        <div className="border-b border-[#ebebef] bg-white px-8 py-5">
          <div className="flex items-center justify-between">
            {/* Left */}
            <div>
              {/*<div className="mb-1 flex items-center gap-1.5 text-[11.5px] text-[#a0a0ac]">
                <span>Admin</span>
                <span className="text-[#d0d0d8]">›</span>
                <span className="text-[#0a0a0a]">Categories</span>
              </div> */}
              <h1 className="font-heading m-0 text-[22px] font-bold tracking-[-0.4px] text-[#0a0a0a]">
                Product Categories
              </h1>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3">
              {/* Stats pill */}
              <div className="flex items-center gap-1.5 rounded-full border border-[#e8e8ec] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#6b6b78]">
                <TrendingUp size={13} className="text-[#10b981]" />
                {categories.length} Total
              </div>

              {/* Add button */}
              <button
                onClick={() => setShowCreateOverlay(true)}
                className="add-btn font-heading flex cursor-pointer items-center gap-1.5 rounded-[10px] border-0 bg-[#0a0a0a] px-4 py-2.5 text-[12.5px] font-bold text-white"
                style={{
                  boxShadow:
                    "0 2px 8px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.08)",
                }}
              >
                <Plus size={14} />
                Add Category
              </button>
            </div>
          </div>
        </div>

        {/* ── Toolbar ─────────────────────────────────────────────────────── */}
        <div className="border-b border-[#ebebef] bg-white px-8 py-3.5">
          <div className="flex items-center justify-between gap-4">
            {/* Search */}
            <div
              className="search-wrap flex items-center gap-2 rounded-[10px] border border-[#e8e8ec] bg-[#f9f9fb] px-3.5 py-2.5 transition-all duration-150"
              style={{ width: 280 }}
            >
              <Search size={13} className="shrink-0 text-[#a0a0ac]" />
              <input
                type="text"
                placeholder="Search categories…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="font-body w-full border-0 bg-transparent text-[12.5px] text-[#0a0a0a] outline-none placeholder:text-[#b8b8c4]"
              />
            </div>

            {/* Filter */}
            <button className="menu-btn flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#e8e8ec] bg-white px-3.5 py-2.5 text-[12.5px] font-medium text-[#6b6b78]">
              <SlidersHorizontal size={13} />
              Sort &amp; Filter
            </button>
          </div>
        </div>

        <div className="px-8 py-6">
          <CategoryGrid
            categories={filteredCategories}
            loading={loading}
            menuOpen={menuOpen}
            onMenuToggle={(id) => setMenuOpen(menuOpen === id ? null : id)}
            onMenuClose={() => setMenuOpen(null)}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>

      {/* Click-away to close menus */}
      {menuOpen !== null && (
        <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(null)} />
      )}

      <CreateCategoryOverlay
        isOpen={showCreateOverlay}
        onClose={() => setShowCreateOverlay(false)}
        onSuccess={refetch}
      />

      <EditCategoryOverlay
        categoryId={editingCategoryId}
        isOpen={showEditOverlay}
        onClose={() => setShowEditOverlay(false)}
        onSuccess={refetch}
      />
    </>
  );
}
