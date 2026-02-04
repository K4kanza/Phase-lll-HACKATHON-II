import React from 'react';
import { useChat } from '../contexts/chatContext';
import styles from './ChatbotButton.module.css';

const ChatbotButton: React.FC = () => {
  const { openChat, state } = useChat();

  return (
    <button
      className={styles['chatbot-button']}
      onClick={openChat}
      aria-label="Open AI Assistant Chat"
      title="AI Assistant"
    >
      <div className={styles['chatbot-icon']} aria-hidden="true">🤖</div>
      {state.hasUnread && <div className={styles['unread-indicator']} aria-label="unread message"></div>}
      <span className={styles['tooltip']}>AI Assistant</span>
    </button>
  );
};

export default ChatbotButton;