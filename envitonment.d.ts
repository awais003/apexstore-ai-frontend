declare global {
    namespace NodeJS {
        interface ProcessEnv {
            NEXT_PUBLIC_BACKEND_URL: string;
            NEXT_PUBLIC_COOKIE_MAX_AGE: string; // .env variables are always strings
            NODE_ENV: 'development' | 'production' | 'test';
        }
    }
}

// This export is necessary to make it a module
export { };