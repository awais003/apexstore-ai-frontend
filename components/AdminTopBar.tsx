"use client";
import React from "react";
import Link from "next/link";
import {
  Search,
  Bell,
  User,
  Sparkles,
  Command,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import CommandPalette from "@/app/admin/products/components/CommandPalette";

interface NavbarProps {
  onSearchClick: () => void;
}

export default function AdminTopBar({ onSearchClick }: NavbarProps) {
  const { user, setUser } = useAuth();

  return (
    <header className="h-16 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between gap-4">
      {/* Left: Search Bar */}
      <div className="flex items-center gap-6 flex-1">
        {/* Quick Link to Root Page */}
        <Link
          href="/"
          target="_blank" // Opens in a new tab
          className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all group border border-transparent hover:border-blue-100"
        >
          <ExternalLink
            size={14}
            className="group-hover:rotate-12 transition-transform"
          />
          View Store
        </Link>

        {/* Global AI Search */}
        {/*<div className="relative group w-full max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors"
            size={16}
          />
          <input
            onClick={onSearchClick}
            type="text"
            placeholder="Search everything with AI..."
            className="w-full bg-gray-50 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-1 bg-white border border-gray-200 px-1.5 py-0.5 rounded text-[10px] text-gray-400 font-mono">
            <Command size={10} /> K
          </div>
        </div> */}
        <CommandPalette />
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-6 ml-auto pl-8">
        {/* AI Status Indicator */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
          <Sparkles size={14} className="animate-pulse" />
          <span className="text-xs font-medium">AI Agent: Idle</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Vertical Divider */}
        <div className="h-8 w-px bg-gray-200 mx-2"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">
              {user ? user.name : "Admin"}
            </p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">
              Super Admin
            </p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
}
