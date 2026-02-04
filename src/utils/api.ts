// API communication utility for frontend
import { API_URL } from '../config';

const API_BASE_URL = API_URL;

interface ApiResponse<T> {
  data?: T;
  error?: string;
}

// Helper function to detect CORS errors
const isCorsError = (error: Error): boolean => {
  return error.message.includes('Failed to fetch') || 
         error.message.includes('NetworkError') ||
         error.message.includes('CORS') ||
         error.message.includes('Network request failed');
};

// Generic function to make API requests with auth token
const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  try {
    const token = localStorage.getItem('auth_token');

    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      mode: 'cors', // Explicitly set CORS mode
    });

    if (!response.ok) {
      const errorData = await response.text();
      return { error: errorData || `HTTP error! status: ${response.status}` };
    }

    if (response.status !== 204) { // 204 No Content
      const data = await response.json();
      return { data };
    }

    return { data: undefined as T }; // For 204 responses
  } catch (error) {
    if (error instanceof Error && isCorsError(error)) {
      console.error('CORS Error: Unable to connect to the backend server. Please check if the server is running and CORS is properly configured.');
      return { error: 'Unable to connect to the server. This may be a CORS issue. Please try again later or contact support.' };
    }
    return { error: error instanceof Error ? error.message : 'Network error' };
  }
};

// Auth API functions
export const authApi = {
  signup: (userData: { email: string; password: string; first_name?: string; last_name?: string }) =>
    apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  signin: (credentials: { email: string; password: string }) =>
    apiRequest('/auth/signin', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
};

// Todo API functions
export const todoApi = {
  getAll: (completed?: boolean) => {
    let url = '/todos';
    if (completed !== undefined) {
      url += `?completed=${completed}`;
    }
    return apiRequest('/todos');
  },

  create: (todoData: { title: string; description?: string; completed?: boolean }) =>
    apiRequest('/todos', {
      method: 'POST',
      body: JSON.stringify(todoData),
    }),

  getById: (id: string) => apiRequest(`/todos/${id}`),

  update: (id: string, todoData: { title?: string; description?: string; completed?: boolean }) =>
    apiRequest(`/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(todoData),
    }),

  delete: (id: string) => 
    apiRequest(`/todos/${id}`, {
      method: 'DELETE',
    }),
};

export default apiRequest;