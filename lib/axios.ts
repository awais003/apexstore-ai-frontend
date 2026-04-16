import Axios from 'axios';
import { AppError } from '../app/utils/errors';

const BACKEND_TO_FRONTEND_MAP = {
    "stock_quantity": "quantity",
};

const axios = Axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000/api',
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json',
    },
    //withCredentials: true, // MUST be true for cookies to work
    //withXSRFToken: true,   // Automatically sends the CSRF token back
});

axios.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// --- LOGGING INTERCEPTOR ---

// 1. Success Logging
axios.interceptors.response.use(
    (response) => {
        if (response.data && response.data.success === false) {
            // This force-triggers the error interceptor (the second function below)
            return Promise.reject(response);
        }

        console.log(`%c [API SUCCESS]: ${response.config.method?.toUpperCase()} ${response.config.url}`,
            'color: #2ecc71; font-weight: bold;',
            response.data);
        return response;
    },
    // 2. Error Logging
    (error) => {
        console.error(error);
        // 1. Initialize a Standard Error Object (Our "Internal Contract")
        const standardized = {
            message: 'Something went wrong',
            fieldErrors: {}, // For red input borders
            isValidation: false,
            status: error.response?.status || 0
        };

        if (error.response) {
            const { data, status, config } = error.response;

            // --- 2. THE TRANSLATOR LAYER ---

            // A. Handle 422 (FastAPI / Pydantic "detail" format)
            if (status === 422 && Array.isArray(data.detail)) {
                standardized.isValidation = true;
                data.detail.forEach((err) => {
                    const serverFieldName = err.loc[err.loc.length - 1];

                    // CHECK MAP: If "stock_quantity" is in map, use "quantity", else use original
                    const uiFieldName = BACKEND_TO_FRONTEND_MAP[serverFieldName] || serverFieldName;

                    standardized.fieldErrors[uiFieldName] = err.msg;
                });
                standardized.message = Object.values(standardized.fieldErrors)[0] || "Validation failed";
            }

            // B. Handle 400 (Your Specific Pattern: { success: false, error: { message: "" } })
            else if (data.error && typeof data.error === 'object') {
                standardized.message = data.error.message || standardized.message;
                // If your 400 pattern also includes field-specific errors
                if (data.error.fields) {
                    standardized.fieldErrors = data.error.fields;
                    standardized.isValidation = true;
                }
            }

            // C. Fallback: Generic field-based errors (Django/Laravel style)
            else if (data.errors || (!data.success && data)) {
                const raw = data.errors || data;
                standardized.isValidation = true;
                Object.keys(raw).forEach(key => {
                    // Apply mapping here too for consistency
                    const uiKey = BACKEND_TO_FRONTEND_MAP[key] || key;
                    standardized.fieldErrors[uiKey] = Array.isArray(raw[key]) ? raw[key][0] : raw[key];
                });
                standardized.message = Object.values(standardized.fieldErrors)[0] || standardized.message;
            }

            // --- 3. GLOBAL ACTIONS ---

            // Auth Logic (Unauthorized 401)
            const isLoginPath = config?.url?.includes('/auth/login');
            if (status === 401 && !isLoginPath) {
                localStorage.clear(); // Clear all at once
                document.cookie = "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
                if (typeof window !== 'undefined') window.location.href = '/login';
            }

            // --- 4. ATTACH TO ERROR OBJECT ---
            /*error.parsedMessage = standardized.message;
            error.fieldErrors = standardized.fieldErrors;
            error.isValidationError = standardized.isValidation;*/

            return Promise.reject(new AppError(
                standardized.message,
                standardized.status,
                standardized.fieldErrors,
                standardized.isValidation
            ));
        } else if (error.request) {
            return Promise.reject(new AppError('Network error: No response from server.', 0));
        } else {
            return Promise.reject(new AppError(error.message, 0));
        }
    }
);

export default axios;