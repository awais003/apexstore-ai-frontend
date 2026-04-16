'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-gray-100 font-sans">
            {/* 1. Newsletter & Social Section */}
            <div className="bg-gray-50 border-b border-gray-100">
                <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-bold text-gray-900">Join our Newsletter</h3>
                        <p className="text-sm text-gray-500">Get updates on new arrivals and special offers.</p>
                    </div>
                    <div className="flex w-full md:w-auto max-w-md gap-2">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-1 px-4 py-2 border border-gray-200 rounded-sm focus:outline-none focus:border-blue-500 text-sm"
                        />
                        <button className="bg-black text-white px-6 py-2 text-xs font-bold uppercase tracking-wider hover:bg-blue-600 transition-colors rounded-sm">
                            Subscribe
                        </button>
                    </div>
                    <div className="flex gap-4">
                        <Link href="#" className="text-gray-400 hover:text-blue-600 transition"><Facebook size={20} /></Link>
                        <Link href="#" className="text-gray-400 hover:text-blue-600 transition"><Twitter size={20} /></Link>
                        <Link href="#" className="text-gray-400 hover:text-blue-600 transition"><Instagram size={20} /></Link>
                        <Link href="#" className="text-gray-400 hover:text-blue-600 transition"><Youtube size={20} /></Link>
                    </div>
                </div>
            </div>

            {/* 2. Main Footer Links */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Column 1: About */}
                    <div>
                        <Link href="/" className="text-2xl font-black tracking-tight mb-6 block">
                            <span className="text-blue-600">Online</span>Sale
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            Experience the future of shopping with ApexStore AI. Personalized, efficient, and secure eCommerce at your fingertips.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-gray-600">
                                <MapPin size={18} className="text-blue-600" /> 123 AI Street, Tech City, PC 54000
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-600">
                                <Phone size={18} className="text-blue-600" /> +1 (555) 000-1234
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-600">
                                <Mail size={18} className="text-blue-600" /> support@apexstore.ai
                            </li>
                        </ul>
                    </div>

                    {/* Column 2: Information */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6">Information</h4>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li><Link href="/about" className="hover:text-blue-600 transition">About Us</Link></li>
                            <li><Link href="/delivery" className="hover:text-blue-600 transition">Delivery Information</Link></li>
                            <li><Link href="/privacy" className="hover:text-blue-600 transition">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-blue-600 transition">Terms & Conditions</Link></li>
                            <li><Link href="/contact" className="hover:text-blue-600 transition">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: My Account */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6">My Account</h4>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li><Link href="/profile" className="hover:text-blue-600 transition">My Account</Link></li>
                            <li><Link href="/orders" className="hover:text-blue-600 transition">Order History</Link></li>
                            <li><Link href="/wishlist" className="hover:text-blue-600 transition">Wishlist</Link></li>
                            <li><Link href="/newsletter" className="hover:text-blue-600 transition">Newsletter</Link></li>
                            <li><Link href="/returns" className="hover:text-blue-600 transition">Returns</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Quick Links */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6">Customer Service</h4>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li><Link href="/help" className="hover:text-blue-600 transition">Help Center</Link></li>
                            <li><Link href="/faq" className="hover:text-blue-600 transition">FAQs</Link></li>
                            <li><Link href="/track-order" className="hover:text-blue-600 transition">Track Your Order</Link></li>
                            <li><Link href="/shipping-rates" className="hover:text-blue-600 transition">Shipping Rates</Link></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* 3. Bottom Bar */}
            <div className="bg-gray-50 border-t border-gray-100 py-6">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-400">
                        &copy; {currentYear} <span className="font-bold">ApexStore AI</span>. All rights reserved. Built with Next.js & Laravel.
                    </p>
                    <div className="flex items-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
                        {/* Use standard payment icons here */}
                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
                    </div>
                </div>
            </div>
        </footer>
    );
}