import { BACKEND_URL } from '../config';

interface ChatRequest {
  message: string;
  conversation_id?: string;
}

interface ToolCall {
  name: string;
  arguments: Record<string, any>;
  result: Record<string, any>;
}

interface ChatResponse {
  conversation_id: string;
  response: string;
  tool_calls: ToolCall[];
  follow_up_required: boolean;
}

// Helper function to detect CORS errors
const isCorsError = (error: Error): boolean => {
  return error.message.includes('Failed to fetch') || 
         error.message.includes('NetworkError') ||
         error.message.includes('CORS') ||
         error.message.includes('Network request failed') ||
         error.message.includes('TypeError');
};

// Helper function to detect network/connection errors
const isNetworkError = (error: Error): boolean => {
  return error.message.includes('Network') ||
         error.message.includes('fetch') ||
         error.name === 'TypeError';
};

/**
 * Sends a message to the AI chatbot and returns the response.
 * @param message The user's message to send to the chatbot
 * @param conversationId Optional ID of an existing conversation to continue
 * @returns The chatbot's response
 */
export const sendMessage = async (
  message: string,
  conversationId?: string
): Promise<ChatResponse> => {
  const token = localStorage.getItem('auth_token');
  const userId = localStorage.getItem('user_id');

  if (!token) {
    throw new Error('User not authenticated');
  }

  if (token === 'demo-token-bypass-active') {
    throw new Error('The AI Assistant requires a real account. Please Logout and Sign In with a registered email to use the Chatbot.');
  }

  if (!userId) {
    throw new Error('User ID not found. Please sign in again.');
  }

  const requestBody: ChatRequest = {
    message,
    ...(conversationId && { conversation_id: conversationId })
  };

  try {
    const response = await fetch(`${BACKEND_URL}/api/${userId}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(requestBody),
      mode: 'cors', // Explicitly set CORS mode
    });

    if (!response.ok) {
      // Handle specific HTTP error codes
      if (response.status === 401) {
        throw new Error('Authentication failed. Please sign in again.');
      }
      if (response.status === 403) {
        throw new Error('Access denied. You do not have permission to use the chatbot.');
      }
      if (response.status === 429) {
        throw new Error('Too many requests. Please wait a moment and try again.');
      }
      if (response.status >= 500) {
        throw new Error('Server error. The chatbot service is temporarily unavailable. Please try again later.');
      }
      
      try {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Request failed with status ${response.status}`);
      } catch (parseError) {
        throw new Error(`Request failed with status ${response.status}`);
      }
    }

    const data: ChatResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error sending message:', error);
    
    // Handle CORS errors with a user-friendly message
    if (error instanceof Error) {
      if (isCorsError(error)) {
        console.error('CORS Error detected. Backend URL:', BACKEND_URL);
        throw new Error('Unable to connect to the AI service. This may be a CORS configuration issue. Please contact support if the problem persists.');
      }
      
      if (isNetworkError(error)) {
        throw new Error('Network error. Please check your internet connection and try again.');
      }
    }
    
    throw error;
  }
};