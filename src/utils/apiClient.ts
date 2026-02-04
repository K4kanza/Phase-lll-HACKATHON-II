// frontend/src/utils/apiClient.ts
import axios, { AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';
import { API_URL } from '../config';

// Create axios instance with proper configuration for cross-origin requests
const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    // For cross-origin requests to HF Space, we use token-based auth (not cookies)
    // So withCredentials should be false
    withCredentials: false,
    timeout: 30000, // 30 second timeout
});

// Helper function to detect CORS errors
const isCorsError = (error: AxiosError): boolean => {
    // CORS errors typically result in no response and a network error
    return !error.response && (
        error.message === 'Network Error' ||
        error.message.includes('CORS') ||
        error.message.includes('cross-origin') ||
        error.code === 'ERR_NETWORK'
    );
};

// Helper function to get user-friendly error message
const getErrorMessage = (error: AxiosError): string => {
    if (isCorsError(error)) {
        return 'Unable to connect to the server. This may be a network or CORS issue. Please check your connection and try again.';
    }
    
    if (error.response) {
        const status = error.response.status;
        const data = error.response.data as { detail?: string; message?: string };
        
        // Return server-provided error message if available
        if (data?.detail) return data.detail;
        if (data?.message) return data.message;
        
        // Default messages based on status code
        switch (status) {
            case 400:
                return 'Invalid request. Please check your input and try again.';
            case 401:
                return 'Authentication failed. Please sign in again.';
            case 403:
                return 'Access denied. You do not have permission to perform this action.';
            case 404:
                return 'Resource not found.';
            case 429:
                return 'Too many requests. Please wait a moment and try again.';
            case 500:
                return 'Server error. Please try again later.';
            case 502:
                return 'Server is temporarily unavailable. Please try again later.';
            case 503:
                return 'Service unavailable. The server may be starting up. Please try again in a moment.';
            default:
                return `Request failed with status ${status}`;
        }
    }
    
    if (error.code === 'ECONNABORTED') {
        return 'Request timed out. Please check your connection and try again.';
    }
    
    return error.message || 'An unexpected error occurred.';
};

// Add a request interceptor to include the auth token in requests
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;
        if (token && token !== 'demo-token-bypass-active') {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Log request in development
        if (process.env.NODE_ENV === 'development') {
            console.log(`[API Request] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
        }
        
        return config;
    },
    (error) => {
        console.error('[API Request Error]', error);
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle errors
apiClient.interceptors.response.use(
    (response) => {
        // Log successful response in development
        if (process.env.NODE_ENV === 'development') {
            console.log(`[API Response] ${response.status} ${response.config.url}`);
        }
        return response;
    },
    (error: AxiosError) => {
        const errorMessage = getErrorMessage(error);
        
        // Log error details
        console.error('[API Error]', {
            url: error.config?.url,
            method: error.config?.method,
            status: error.response?.status,
            message: errorMessage,
            isCors: isCorsError(error),
        });

        // Handle CORS errors
        if (isCorsError(error)) {
            console.error('CORS Error: Unable to connect to the backend server at', API_URL);
            console.error('Please ensure the backend server has proper CORS configuration.');
        }

        // Handle 401 Unauthorized errors - redirect to signin
        if (error.response && error.response.status === 401) {
            // Only redirect if not already on login/signin pages
            if (typeof window !== 'undefined' &&
                !window.location.pathname.includes('/signin') &&
                !window.location.pathname.includes('/signup')) {
                localStorage.removeItem('auth_token');
                window.location.href = '/signin?error=' + encodeURIComponent('Session expired. Please sign in again.');
            }
        }

        // Create enhanced error with user-friendly message
        const enhancedError = new Error(errorMessage) as Error & { 
            originalError: AxiosError;
            status?: number;
            isCorsError: boolean;
        };
        enhancedError.originalError = error;
        enhancedError.status = error.response?.status;
        enhancedError.isCorsError = isCorsError(error);

        return Promise.reject(enhancedError);
    }
);

export default apiClient;
