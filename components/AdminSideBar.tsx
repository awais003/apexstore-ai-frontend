"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  Package,
  BrainCircuit,
  BarChart3,
  Settings,
  LogOut,
  Sparkles,
  Boxes,
} from "lucide-react";

const menuItems = [
  {
    group: "Management",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard" },
      { name: "Customers", icon: Users, href: "/admin/users" },
      { name: "Products", icon: Package, href: "/admin/products" },
      { name: "Categories", icon: Boxes, href: "/admin/categories" },
      { name: "Orders", icon: ShoppingBag, href: "/admin/orders" },
    ],
  },
  {
    group: "AI Command",
    items: [
      { name: "AI Inventory", icon: Sparkles, href: "/admin/ai/inventory" },
      {
        name: "Semantic Search",
        icon: BrainCircuit,
        href: "/admin/ai/embeddings",
      },
      { name: "Analytics", icon: BarChart3, href: "/admin/analytics" },
    ],
  },
];

export default function AdminSideBar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-100 flex flex-col p-4">
      {/* Branding */}
      <div className="px-4 py-6 mb-4">
        <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
          <BrainCircuit size={28} />
          ApexStore <span className="text-gray-400 font-light text-sm">AI</span>
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-grow space-y-8">
        {menuItems.map((section) => (
          <div key={section.group}>
            <h3 className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              {section.group}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? "bg-blue-50 text-blue-600"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <item.icon
                        size={18}
                        className={isActive ? "text-blue-600" : "text-gray-400"}
                      />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="pt-4 border-t border-gray-100">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg"
        >
          <Settings size={18} />
          Settings
        </Link>
        <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg mt-1">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
