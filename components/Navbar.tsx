'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import axios from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import { Bookmark, ShoppingCart, User, ShoppingBag, Search, ChevronDown } from "lucide-react";

interface Category {
    id: number;
    name: string;
    slug: string;
}

export default function Navbar() {
    const { user, setUser } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const categoriesDropdownRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const pathname = usePathname();
    const { logout } = useAuth()

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get('/api/categories');
                setCategories(response.data);
            } catch (error) {
                console.error('Failed to fetch categories:', error);
            }
        };
        //fetchCategories();
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
            if (categoriesDropdownRef.current && !categoriesDropdownRef.current.contains(event.target as Node)) {
                setIsCategoriesOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = async () => {
        try {
            logout()
        } catch (error) { console.error(error); }
    };

    const visibleCategories = categories.slice(0, 3);
    const otherCategories = categories.slice(3);

    return (
        <header className="w-full bg-white shadow-sm border-b border-gray-100">
            {/* Main Header Middle Area */}
            <div className="container mx-auto px-4 py-5 flex items-center justify-between gap-8">

                {/* 1. Logo */}
                <Link href="/" className="text-3xl font-black tracking-tight shrink-0">
                    <span className="text-blue-600">Apex</span>Store
                </Link>

                {/* 2. Centered Search Bar (Template style) */}
                <div className="flex-1 max-w-2xl relative group hidden md:block">
                    <div className="flex items-center border-2 border-gray-100 group-focus-within:border-blue-500 rounded-md overflow-hidden transition-all bg-gray-50/50">
                        <input
                            type="text"
                            placeholder="Search Products..."
                            className="w-full px-5 py-2.5 text-sm outline-none bg-transparent"
                        />
                        <div className="px-4 text-gray-400">
                            <Search size={20} strokeWidth={2} />
                        </div>
                    </div>
                </div>

                {/* 3. Icons Section */}
                <div className="flex items-center gap-5 shrink-0">
                    <button className="text-gray-700 hover:text-blue-600 transition relative group">
                        <Bookmark size={24} strokeWidth={1.5} fill='none'
                            className="text-black hover:text-black transition-colors" />
                        <span className="absolute -top-1 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                            0
                        </span>
                    </button>

                    <button className="relative hover:text-primary transition-colors">
                        <ShoppingBag size={22} strokeWidth={1.5} />
                        <span className="absolute -top-1 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] text-white">
                            2
                        </span>
                        <span className="sr-only">Cart</span>
                    </button>

                    {/* User Dropdown */}
                    <div className="relative border-l pl-5 ml-2" ref={dropdownRef}>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="flex items-center gap-2 group"
                        >
                            <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-blue-50 transition">
                                <span className="text-gray-600 group-hover:text-blue-600 text-lg">👤</span>
                            </div>
                            <div className="hidden lg:block text-left">
                                <p className="text-[10px] uppercase text-gray-400 font-bold leading-none">Account</p>
                                <p className="text-sm font-bold text-gray-800 leading-tight">
                                    {user ? user.name || 'My Profile' : 'Login'}
                                </p>
                            </div>
                            <ChevronDown
                                size={14}
                                className={`text-gray-400 transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        {isMenuOpen && (
                            <div className="absolute right-0 mt-4 w-56 bg-white border border-gray-200 shadow-2xl rounded-sm z-[100] py-1">
                                {user ? (
                                    <>
                                        <div className="px-4 py-3 border-b bg-gray-50/50">
                                            <p className="text-xs text-gray-500 font-medium">Welcome back,</p>
                                            <p className="text-sm font-bold truncate">{user.email}</p>
                                        </div>
                                        {user.role === "admin" && (
                                            <Link
                                                href="/admin/dashboard"
                                                onClick={() => setIsMenuOpen(false)}
                                                className="block px-4 py-2.5 text-sm font-bold text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 transition"
                                            >
                                                Admin Dashboard
                                            </Link>
                                        )}
                                        <Link href="/profile" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">Profile Settings</Link>
                                        <Link href="/orders" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">My Orders</Link>
                                        <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 font-bold transition">Sign Out</button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="block px-4 py-3 text-sm font-bold text-center bg-blue-600 text-white m-2 rounded hover:bg-black transition"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href="/register"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="block px-4 py-2 text-sm text-gray-600 text-center hover:underline"
                                        >
                                            Create an Account
                                        </Link>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Category Navigation */}
            <div className="border-t border-gray-100 hidden lg:block">
                <div className="container mx-auto px-4 flex gap-10">
                    <Link
                        href="/"
                        className={`py-3 text-[13px] font-bold uppercase tracking-wider transition-all border-b-2 ${pathname === '/'
                            ? 'text-blue-600 border-blue-600'
                            : 'text-gray-800 border-transparent hover:text-blue-600 hover:border-blue-600'
                            }`}
                    >
                        Home
                    </Link>

                    {visibleCategories.map((category) => {
                        const href = `/category/${category.slug}`;
                        const isActive = pathname === href;

                        return (
                            <Link
                                key={category.id}
                                href={href}
                                className={`py-3 text-[13px] font-bold uppercase tracking-wider transition-all border-b-2 ${isActive
                                    ? 'text-blue-600 border-blue-600'
                                    : 'text-gray-800 border-transparent hover:text-blue-600 hover:border-blue-600'
                                    }`}
                            >
                                {category.name}
                            </Link>
                        );
                    })}

                    {otherCategories.length > 0 && (
                        <div className="relative flex items-center" ref={categoriesDropdownRef}>
                            <button
                                onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                                className={`py-3 text-[13px] font-bold uppercase tracking-wider transition-all border-b-2 flex items-center gap-1 ${isCategoriesOpen
                                    ? 'text-blue-600 border-blue-600'
                                    : 'text-gray-800 border-transparent hover:text-blue-600 hover:border-blue-600'
                                    }`}
                            >
                                Other Categories <ChevronDown size={14} className={isCategoriesOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
                            </button>

                            {isCategoriesOpen && (
                                <div className="absolute top-full left-0 mt-0 w-56 bg-white border border-gray-200 shadow-2xl rounded-sm z-[100] py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                                    {otherCategories.map((category) => (
                                        <Link
                                            key={category.id}
                                            href={`/category/${category.slug}`}
                                            onClick={() => setIsCategoriesOpen(false)}
                                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                                        >
                                            {category.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}