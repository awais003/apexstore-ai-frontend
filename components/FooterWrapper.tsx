'use client';

import Footer from "./Footer";
import { usePathname } from 'next/navigation';


export default function FooterWrapper() {
    const pathname = usePathname();

    // List of routes where we DON'T want the Navbar to show
    const authRoutes = ['/login', '/register', '/forgot-password', '/password-reset'];

    // Check if current path starts with any of the auth routes
    const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));

    if (isAuthRoute) {
        return null;
    }

    return <Footer />;
}