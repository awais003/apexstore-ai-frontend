const BASE_URL = process.env.BASE_URL || "http://localhost:8000/api"

export const API_ENDPOINTS = {
    login: '${BASE_UR}/auth/login',
    register: '${BASE_URL}/auth/user/register'
}