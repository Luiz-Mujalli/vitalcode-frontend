// =====================================================================================
// Imports

import axios from 'axios';

import tokenService from './auth/tokenService';

// =====================================================================================
// API Configuration

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// =====================================================================================
// Request Interceptor

api.interceptors.request.use(
    (config) => {
        const token = tokenService.getToken();

        if (token && config.url !== '/auth/login') {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => Promise.reject(error)
);

// =====================================================================================
// Response Interceptor

api.interceptors.response.use(
    (response) => response,

    (error) => {
        const status = error.response?.status;
        const requestURL = error.config?.url;

        const requestToken =
            error.config?.headers?.Authorization;

        const currentToken = tokenService.getToken();

        if (
            status === 401 &&
            requestURL !== '/auth/login' &&
            currentToken &&
            requestToken === `Bearer ${currentToken}`
        ) {
            tokenService.removeToken();

            window.dispatchEvent(
                new Event('vitalcode:unauthorized')
            );
        }

        return Promise.reject(error);
    }
);

// =====================================================================================
// Export

export default api;