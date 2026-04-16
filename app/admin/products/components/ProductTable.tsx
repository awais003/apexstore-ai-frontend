import ProductRow from "./ProductRow";

interface ProductTableProps {
  data: {
    items: any[];
    count: number;
  };
  isLoading: boolean;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  pageSize: number;
  onDelete: (productId: number) => void;
  onEdit: (productId: number) => void;
  onView: (productId: number) => void;
}

export default function ProductTable({
  data,
  isLoading,
  currentPage,
  setCurrentPage,
  pageSize,
  onDelete,
  onEdit,
  onView,
}: ProductTableProps) {
  const totalPages = Math.ceil(data?.count ?? 0 / pageSize);

  if (isLoading)
    return (
      <div className="p-10 text-center text-gray-500">
        Loading ApexStore Inventory...
      </div>
    );

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50/50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-nowrap">
                Product Details
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-nowrap">
                Status
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-nowrap">
                Inventory
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-nowrap">
                Optimization
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-nowrap">
                Price
              </th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.items?.map((product: any) => (
              <ProductRow
                key={product.id}
                product={product}
                onDelete={onDelete}
                onEdit={onEdit}
                onView={onView}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer / Pagination Placeholder */}
      <div className="p-4 bg-gray-50/50 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500 font-medium">
        <span>
          Showing{" "}
          <span className="text-gray-900 font-bold">
            {(currentPage - 1) * pageSize + 1}
          </span>{" "}
          to{" "}
          <span className="text-gray-900 font-bold">
            {Math.min(currentPage * pageSize, data?.count ?? 0)}
          </span>{" "}
          of <span className="text-gray-900 font-bold">{data?.count ?? 0}</span>{" "}
          Products
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage * pageSize >= (data?.count ?? 0)}
            className="px-4 py-2 bg-blue-600 border border-gray-200 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-white"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
