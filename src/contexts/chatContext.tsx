import React, { createContext, useContext, useReducer } from 'react';

// Define the shape of our chat state
interface ChatState {
  isOpen: boolean;
  hasUnread: boolean;
}

// Define the actions that can be dispatched
type ChatAction =
  | { type: 'OPEN_CHAT' }
  | { type: 'CLOSE_CHAT' }
  | { type: 'MARK_READ' }
  | { type: 'NEW_MESSAGE' };

// Initial state
const initialState: ChatState = {
  isOpen: false,
  hasUnread: false,
};

// Create the context
const ChatContext = createContext<{
  state: ChatState;
  openChat: () => void;
  closeChat: () => void;
  markRead: () => void;
  newMessage: () => void;
} | undefined>(undefined);

// Reducer function to handle state changes
const chatReducer = (state: ChatState, action: ChatAction): ChatState => {
  switch (action.type) {
    case 'OPEN_CHAT':
      return { ...state, isOpen: true };
    case 'CLOSE_CHAT':
      return { ...state, isOpen: false };
    case 'MARK_READ':
      return { ...state, hasUnread: false };
    case 'NEW_MESSAGE':
      return { ...state, hasUnread: true };
    default:
      return state;
  }
};

// Provider component
export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const openChat = () => {
    dispatch({ type: 'OPEN_CHAT' });
    // Mark as read when opening the chat
    setTimeout(() => dispatch({ type: 'MARK_READ' }), 100);
  };

  const closeChat = () => dispatch({ type: 'CLOSE_CHAT' });
  const markRead = () => dispatch({ type: 'MARK_READ' });
  const newMessage = () => dispatch({ type: 'NEW_MESSAGE' });

  return (
    <ChatContext.Provider value={{ state, openChat, closeChat, markRead, newMessage }}>
      {children}
    </ChatContext.Provider>
  );
};

// Custom hook to use the chat context
export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};