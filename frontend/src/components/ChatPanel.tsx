import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../contexts/chatContext';
import { sendMessage } from '../services/chat';
import styles from './ChatPanel.module.css';

interface Message {
  id: string;
  sender: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
}

const ChatPanel: React.FC = () => {
  const { state, closeChat, newMessage } = useChat();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      content: 'Hello! I\'m your AI assistant. How can I help you with your tasks today?',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async () => {
    if (inputValue.trim() && !isLoading) {
      // Add user message
      const newUserMessage: Message = {
        id: Date.now().toString(),
        sender: 'user',
        content: inputValue,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, newUserMessage]);
      setInputValue('');
      setIsLoading(true);

      try {
        // Send message to backend
        const response = await sendMessage(inputValue, conversationId || undefined);

        // Update conversation ID if it changed
        if (response.conversation_id !== conversationId) {
          setConversationId(response.conversation_id);
        }

        // DISPATCH EVENT: If a tool was called that modifies tasks, tell the UI to refresh
        if (response.tool_calls && response.tool_calls.length > 0) {
          const taskTools = ['add_task', 'update_task', 'delete_task', 'complete_task'];
          const shouldRefresh = response.tool_calls.some((tc: any) => taskTools.includes(tc.name));

          if (shouldRefresh) {
            window.dispatchEvent(new CustomEvent('REFRESH_TODOS'));
          }
        }

        // Add AI response
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          content: response.response,
          timestamp: new Date(),
        };

        setMessages(prev => [...prev, aiResponse]);
      } catch (error: any) {
        // Add error message
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'system',
          content: error.message || 'Sorry, there was an error processing your request.',
          timestamp: new Date(),
        };

        setMessages(prev => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      closeChat();
      setIsClosing(false);
    }, 300); // Match the animation duration
  };

  if (!state.isOpen && !isClosing) return null;

  return (
    <div
      className={`${styles['chat-panel']} ${isClosing ? styles.closing : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-panel-title"
    >
      <div className={styles['chat-header']}>
        <h3 id="chat-panel-title">AI Assistant</h3>
        <button
          onClick={handleClose}
          className={styles['close-button']}
          aria-label="Close chat panel"
        >
          ✕
        </button>
      </div>
      <div
        className={styles['chat-messages']}
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`${styles.message} ${styles[message.sender] || ''}`}
            role="listitem"
          >
            <div className={styles['message-content']}>{message.content}</div>
            <div className={styles['message-timestamp']}>
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className={styles['chat-input-area']}>
        <textarea
          id="chat-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message here..."
          rows={2}
          disabled={isLoading}
          aria-label="Type your message to the AI assistant"
        />
        <button
          onClick={handleSend}
          disabled={!inputValue.trim() || isLoading}
          aria-describedby="chat-input"
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  );
};

export default ChatPanel;