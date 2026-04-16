import { Search } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3f3f6]">
        <Search size={22} className="text-[#b0b0bc]" />
      </div>
      <p className="font-heading text-[14px] font-bold text-[#0a0a0a]">
        No categories found
      </p>
      <p className="mt-1 text-[12px] text-[#a0a0ac]">
        Try a different search term.
      </p>
    </div>
  );
}
