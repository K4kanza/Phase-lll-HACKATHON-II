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

// Helper function to get user ID from localStorage
const getUserId = (): string | null => {
  return localStorage.getItem('user_id');
};

// Auth API functions
export const authApi = {
  signup: (userData: { 
    email: string; 
    password: string; 
    first_name?: string; 
    last_name?: string;
    username?: string;
  }) => {
    // Transform to backend expected format
    const backendData = {
      username: userData.username || userData.email.split('@')[0],
      email: userData.email,
      full_name: `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || userData.email.split('@')[0],
      password: userData.password,
      is_active: true,
      is_superuser: false,
    };
    return apiRequest('/api/auth/sign-up', {
      method: 'POST',
      body: JSON.stringify(backendData),
    });
  },

  signin: (credentials: { email: string; password: string }) =>
    apiRequest('/api/auth/sign-in', {
      method: 'POST',
      body: JSON.stringify({
        grant_type: 'password',
        username: credentials.email, // Backend uses username field (can be email)
        password: credentials.password,
        scope: '',
      }),
    }),

  logout: () =>
    apiRequest('/api/auth/logout', {
      method: 'POST',
    }),
};

// Todo/Task API functions - uses /api/{user_id}/tasks endpoints
export const todoApi = {
  getAll: (completed?: boolean) => {
    const userId = getUserId();
    if (!userId) {
      return Promise.resolve({ error: 'User not authenticated' });
    }
    let url = `/api/${userId}/tasks`;
    if (completed !== undefined) {
      url += `?completed=${completed}`;
    }
    return apiRequest(url);
  },

  create: (todoData: { title: string; description?: string; completed?: boolean }) => {
    const userId = getUserId();
    if (!userId) {
      return Promise.resolve({ error: 'User not authenticated' });
    }
    return apiRequest(`/api/${userId}/tasks`, {
      method: 'POST',
      body: JSON.stringify(todoData),
    });
  },

  getById: (id: string) => {
    const userId = getUserId();
    if (!userId) {
      return Promise.resolve({ error: 'User not authenticated' });
    }
    return apiRequest(`/api/${userId}/tasks/${id}`);
  },

  update: (id: string, todoData: { title?: string; description?: string; completed?: boolean }) => {
    const userId = getUserId();
    if (!userId) {
      return Promise.resolve({ error: 'User not authenticated' });
    }
    return apiRequest(`/api/${userId}/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(todoData),
    });
  },

  delete: (id: string) => {
    const userId = getUserId();
    if (!userId) {
      return Promise.resolve({ error: 'User not authenticated' });
    }
    return apiRequest(`/api/${userId}/tasks/${id}`, {
      method: 'DELETE',
    });
  },

  toggleComplete: (id: string) => {
    const userId = getUserId();
    if (!userId) {
      return Promise.resolve({ error: 'User not authenticated' });
    }
    return apiRequest(`/api/${userId}/tasks/${id}/complete`, {
      method: 'PATCH',
    });
  },
};

export default apiRequest;