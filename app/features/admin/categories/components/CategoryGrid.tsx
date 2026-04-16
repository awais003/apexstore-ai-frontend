import { Category } from "../types/category.types";
import CategoryCard from "./CategoryCard";
import EmptyState from "./EmptyState";

interface CategoryGridProps {
  categories: Category[];
  loading: boolean;
  menuOpen?: null | number;
  onMenuToggle: (id: number) => void;
  onMenuClose: () => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function CategoryGrid({
  categories,
  loading = false,
  menuOpen,
  onMenuToggle,
  onMenuClose,
  onEdit,
  onDelete,
}: CategoryGridProps) {
  if (loading) return <div>Loading categories...</div>;
  return (
    <div className="px-8 py-6">
      {categories.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((cat, i) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              animDelay={i * 40}
              menuOpen={menuOpen === cat.id}
              onMenuToggle={() => onMenuToggle?.(cat.id)}
              onMenuClose={onMenuClose}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
