"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Plus,
  Eye,
  MoreHorizontal,
  Filter,
  Download,
  Package,
  Shield,
  TrendingUp,
  Gauge,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const orders = [
  {
    id: "#1005",
    customer: "Alice Johnson",
    amount: "150.00",
    payment: "Paid",
    fulfillment: "Pending",
    risk: "Low",
    date: "2026-04-05",
  },
  {
    id: "#1004",
    customer: "Bob Smith",
    amount: "225.50",
    payment: "Paid",
    fulfillment: "Fulfilled",
    risk: "Low",
    date: "2026-04-04",
  },
  {
    id: "#1003",
    customer: "Bob Smith",
    amount: "340.00",
    payment: "Paid",
    fulfillment: "Unfulfilled",
    risk: "Low",
    date: "2026-04-03",
  },
  {
    id: "#1002",
    customer: "Alic Bonee",
    amount: "89.99",
    payment: "Paid",
    fulfillment: "Fulfilled",
    risk: "Medium",
    date: "2026-04-02",
  },
  {
    id: "#1001",
    customer: "Alice Johnson",
    amount: "475.00",
    payment: "Unpaid",
    fulfillment: "Unfulfilled",
    risk: "High",
    date: "2026-04-01",
  },
];

const ITEMS_PER_PAGE = 4;

export default function OrdersPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const totalPages = Math.ceil(orders.length / ITEMS_PER_PAGE);

  const paginatedOrders = orders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <div className="min-h-screen">
      <main className="px-6 py-6 max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage and track customer orders
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 shadow-sm">
              <Plus className="w-4 h-4" />
              Create Order
            </button>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs text-gray-500">Revenue</p>
                <p className="text-lg font-bold">$32.3K</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Gauge className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="text-xs text-gray-500">Fulfillment</p>
                <p className="text-lg font-bold">96%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-purple-600" />
              <div>
                <p className="text-xs text-gray-500">Risk Alerts</p>
                <p className="text-lg font-bold">2</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Package className="w-5 h-5 text-amber-600" />
              <div>
                <p className="text-xs text-gray-500">Orders Today</p>
                <p className="text-lg font-bold">47</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm mb-6 p-4">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                placeholder="Search orders..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>

            <button className="px-4 py-2 border rounded-xl bg-white hover:bg-gray-50">
              <Filter className="w-4 h-4" />
            </button>

            <button className="px-4 py-2 border rounded-xl bg-white hover:bg-gray-50">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full table-auto min-w-0">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-xs text-gray-500 uppercase tracking-wide">
                <th className="px-6 py-3 whitespace-nowrap">Order</th>
                <th className="px-6 py-3 whitespace-nowrap">Customer</th>
                <th className="px-6 py-3 whitespace-nowrap">Date</th>
                <th className="px-6 py-3 whitespace-nowrap">Payment</th>
                <th className="px-6 py-3 whitespace-nowrap">Fulfillment</th>
                <th className="px-6 py-3 whitespace-nowrap">Risk</th>
                <th className="px-6 py-3 whitespace-nowrap">Total</th>
                <th className="px-6 py-3 whitespace-nowrap">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {paginatedOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {order.id}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">
                      {order.customer}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(order.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={order.payment} />
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={order.fulfillment} />
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`text-sm font-medium ${
                        order.risk === "High"
                          ? "text-red-600"
                          : order.risk === "Medium"
                            ? "text-amber-600"
                            : "text-emerald-600"
                      }`}
                    >
                      {order.risk}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    ${order.amount}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 relative">
                      <button className="p-2 rounded-lg hover:bg-gray-100 transition">
                        <Eye className="w-4 h-4 text-gray-500" />
                      </button>

                      <div className="relative">
                        <button
                          onClick={() =>
                            setOpenMenu(openMenu === order.id ? null : order.id)
                          }
                          className="p-2 rounded-lg hover:bg-gray-100 transition"
                        >
                          <MoreHorizontal className="w-4 h-4 text-gray-500" />
                        </button>

                        {openMenu === order.id && (
                          <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-gray-200 bg-white shadow-lg py-2 flex flex-col">
                            <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">
                              Edit Order
                            </button>
                            <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">
                              Cancel
                            </button>
                            <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">
                              Duplicate
                            </button>
                            <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">
                              Archive
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="p-2 border rounded-lg hover:bg-gray-50"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                className="p-2 border rounded-lg hover:bg-gray-50"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Paid: "bg-emerald-50 text-emerald-700",
    Unpaid: "bg-red-50 text-red-700",
    Pending: "bg-amber-50 text-amber-700",
    Fulfilled: "bg-emerald-50 text-emerald-700",
    Unfulfilled: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-lg text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
