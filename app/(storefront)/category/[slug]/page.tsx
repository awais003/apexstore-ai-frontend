'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from '@/lib/axios';

export default function CategoryPage() {
    const params = useParams();
    const [category, setCategory] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Here you would typically fetch products for this category
        // For now, we'll just show the category slug/name
        setLoading(false);
    }, [params.slug]);

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold uppercase tracking-widest text-gray-800 mb-6">
                Category: <span className="text-blue-600">{params.slug}</span>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {/* Placeholder for products */}
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div key={i} className="bg-gray-50 border border-gray-100 rounded-lg h-64 animate-pulse flex items-center justify-center">
                        <span className="text-gray-300">Product Placeholder {i}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
