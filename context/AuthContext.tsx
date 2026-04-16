'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from '@/lib/axios';
import { useRouter } from 'next/navigation';

type User = {
    id: number;
    email: string;
    name?: string;
    role: string;
};

type AuthContextType = {
    user: User | null;
    setUser: (user: User | null) => void;
    loading: boolean;
    refreshUser: () => Promise<void>;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter()

    const checkUser = async () => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    
        // If no token, don't even call the backend. Just stop loading.
        if (!token) {
            setLoading(false);
            return;
        }

        try {
            const response = await axios.get('/auth/user');
            const result = response.data;

            if (result.success) {
                setUser(result.data);
            }
        } catch (err) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("role");
        document.cookie = "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
        document.cookie = "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
        setUser(null);
        router.push("/");
    };

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        if (token) {
            checkUser();
        } else {
            setLoading(false)
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser, loading, refreshUser: checkUser, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};