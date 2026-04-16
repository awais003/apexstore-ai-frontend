"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import {
  Search,
  Grid3X3,
  DollarSign,
  ArrowLeftRight,
  ShieldCheck,
  Building2,
  Clock,
  Sparkles,
  Eye,
  Calendar,
  Settings,
  Star,
  ArrowUp,
  ArrowDown,
  CornerDownLeft,
} from "lucide-react";

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // =========================
  // AUTO FOCUS (FIXED)
  // =========================
  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [isOpen]);

  // =========================
  // DATA
  // =========================
  const filterChips = [
    { label: "Operations", icon: Grid3X3 },
    { label: "Financials", icon: DollarSign },
    { label: "Transactions", icon: ArrowLeftRight },
    { label: "Revenue Assurance", icon: ShieldCheck },
    { label: "Industry", icon: Building2 },
  ];

  const commands = [
    {
      group: "Recent",
      items: [
        { icon: Clock, title: "Bank pending transactions" },
        { icon: Clock, title: "Batch 111 transactions" },
        { icon: Clock, title: "United bank session processing" },
      ],
    },
    {
      group: "Quick Actions",
      items: [
        { icon: Sparkles, title: "Go to Overview", starred: true },
        { icon: Eye, title: "View 12 months data" },
        { icon: Calendar, title: "View 30 days data" },
        { icon: Calendar, title: "View 7 days data" },
      ],
    },
    {
      group: "Operations",
      items: [
        { icon: Settings, title: "View Operations" },
        { icon: Settings, title: "View Services" },
      ],
    },
  ];

  // =========================
  // FILTERING
  // =========================
  const filteredCommands = useMemo(() => {
    if (!searchQuery) return commands;

    return commands
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [searchQuery]);

  const flatItems = filteredCommands.flatMap((g) => g.items);

  // =========================
  // KEYBOARD NAVIGATION
  // =========================
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }

      if (!isOpen) return;

      if (e.key === "Escape") setIsOpen(false);

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % flatItems.length);
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          prev === 0 ? flatItems.length - 1 : prev - 1,
        );
      }

      if (e.key === "Enter") {
        const selected = flatItems[activeIndex];
        if (selected) {
          console.log("Selected:", selected.title);
          setIsOpen(false);
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, flatItems, activeIndex]);

  // =========================
  // CLICK OUTSIDE
  // =========================
  {
    /*useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []); */
  }

  // =========================
  // UI
  // =========================
  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      {/* Collapsed */}
      <div
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-2 px-3 py-2 bg-white border rounded-lg cursor-pointer transition-all
        ${isOpen ? "opacity-0 pointer-events-none" : "border-blue-500 hover:border-blue-600"}`}
      >
        <Search className="h-4 w-4 text-slate-400" />
        <span className="text-sm text-slate-400 flex-1">
          Search or type a command
        </span>
        <span className="text-[10px] px-1.5 py-0.5 font-mono text-slate-400 border rounded bg-white">
          ⌘K
        </span>
      </div>

      {/* Expanded */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" />

          {/* Palette */}
          <div className="absolute top-0 left-0 right-0 z-50 bg-white border-2 border-blue-700 rounded-xl shadow-xl overflow-hidden">
            {/* Input */}
            <div className="p-4 border-b border-b-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  ref={inputRef}
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  placeholder="Search commands..."
                  className="w-full h-10 pl-10 pr-4 rounded-md bg-slate-50 
                  focus:ring-2 focus:ring-blue-700 outline-none"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="px-5 py-3.5 border-b border-b-gray-200">
              <div className="flex flex-wrap gap-2">
                {filterChips.map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <button
                      key={chip.label}
                      className="flex items-center gap-1.5 h-7 px-3 text-xs font-medium 
                      rounded-md border border-slate-200 bg-white 
                      hover:border-blue-500 hover:bg-blue-50 transition-all"
                    >
                      <Icon className="h-3.5 w-3.5 text-blue-600" />
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Results */}
            <div className="max-h-[320px] overflow-y-auto px-2 py-2">
              {filteredCommands.map((group, gi) => (
                <div key={gi} className="mb-3">
                  <p className="px-3 mb-1 text-xs text-slate-500">
                    {group.group}
                  </p>

                  {group.items.map((item, i) => {
                    const Icon = item.icon;
                    const globalIndex =
                      filteredCommands
                        .slice(0, gi)
                        .reduce((acc, g) => acc + g.items.length, 0) + i;

                    const isActive = globalIndex === activeIndex;

                    return (
                      <div
                        key={i}
                        className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition-all
                        ${isActive ? "bg-blue-50 border border-blue-500" : "hover:bg-blue-50"}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-blue-600" />
                          <span className="text-sm text-slate-800">
                            {item.title}
                          </span>
                          {item.starred && (
                            <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 border-t bg-slate-50/70 backdrop-blur-sm text-xs text-slate-500 flex justify-between">
              <div className="flex gap-4 items-center">
                <span className="flex items-center gap-1">
                  <ArrowUp className="h-3 w-3" />
                  <ArrowDown className="h-3 w-3" />
                </span>
                <span className="flex items-center gap-1">
                  <CornerDownLeft className="h-3 w-3" />
                  Select
                </span>
              </div>
              <span className="text-blue-600">Esc to close</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
