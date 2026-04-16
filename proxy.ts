
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest, response: NextResponse) {
    // 1. Get the auth hint cookie
    const token = request.cookies.get('access_token')?.value;
    const role = request.cookies.get('role')?.value; // 'admin' or 'customer'
    const { pathname } = request.nextUrl;

    // 1. Define Route Categories
    const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register') || pathname.startsWith('/forgot-password');
    const isAdminPage = pathname.startsWith('/admin');
    const isPublicPage = pathname === '/' || pathname.startsWith('/products');

    if (token) {
        if (isAuthPage) {
            return NextResponse.redirect(
                new URL(role === 'admin' ? '/admin/dashboard' : '/', request.url)
            );
        }

        if (isAdminPage && role !== 'admin') {
            return NextResponse.redirect(new URL('/', request.url));
        }
    } else {
        if (isAdminPage) {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }

    return NextResponse.next();
}

// 3. Only run this on specific routes for performance
export const config = {
    matcher: ['/login', '/register', '/forgot-password', '/password-reset/:path*', '/admin/:path*'],
}