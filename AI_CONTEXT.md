# AI Context for ApexStore Front

## Tech Stack
- **Framework:** Next.js 16.1.1 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4, Lucide React (Icons)
- **State Management:** React Context (`AuthContext`), React Query (`@tanstack/react-query`)
- **API Client:** Axios (Custom instance in `lib/axios.ts`)
- **Backend:** Laravel (Inferred from XSRF/Sanctum usage)

## Project Purpose
Frontend for "ApexStore", a modern e-commerce application.

## Current Features Implemented
- **Authentication:**
  - Login, Register, Logout
  - Forgot Password, Password Reset
  - Protected routes via Middleware (implied) and AuthContext
- **Navigation:**
  - Responsive Navbar with dynamic categories fetched from `/api/categories`
  - "Home" + Top 3 categories + "Other Categories" dropdown
  - User account dropdown (Profile, Orders, Logout)
  - Footer component
- **API Integration:**
  - Centralized Axios instance with automatic XSRF token handling
  - Global error handling and logging interceptors

## Work in Progress
- **Home Page:** Currently a placeholder (`app/page.tsx`).
- **Product Browsing:** Category pages (`app/category/[slug]`) need implementation.
- **Shopping Cart:** UI present in Navbar, but logic/state missing.
- **User Dashboard:** Profile and Order pages linked but not implemented.

## Important Files and Directories
- `app/`: Next.js App Router pages and layouts.
  - `layout.tsx`: Root layout with AuthProvider and global wrappers.
  - `components/`: Reusable UI components.
    - `Navbar.tsx`: Main navigation logic.
  - `context/AuthContext.tsx`: User authentication state.
  - `lib/axios.ts`: Axios configuration with interceptors.

## Coding Conventions and Decisions
- **Styling:** Use Tailwind CSS for all styling.
- **State:** Use `AuthContext` for user session; favor React Query for server state.
- **API:** Always use `@/lib/axios` for requests to ensure credentials and interceptors apply.
- **Imports:** Use `@/` alias for absolute imports.
- **Type Safety:** strict TypeScript usage; avoid `any`.

## Known Issues / TODOs
- Implement product listing on Home and Category pages.
- Build Product Detail Page.
- Implement Cart state & Checkout flow.
- Create User Profile and Orders pages.
- Ensure proper error boundary handling for API failures.
