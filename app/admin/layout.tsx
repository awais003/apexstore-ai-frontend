"use client";
import "@/app/globals.css";
import AdminSideBar from "@/components/AdminSideBar";
import AdminTopBar from "@/components/AdminTopBar";
import CommandPalette from "./products/components/CommandPalette";
import { useState, useEffect } from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Move the shortcut listener here so it's global
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap"
        rel="stylesheet"
      />
      <AdminSideBar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminTopBar onSearchClick={() => setIsPaletteOpen(true)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
