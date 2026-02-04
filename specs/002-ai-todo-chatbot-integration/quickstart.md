# Quickstart Guide: AI Todo Chatbot Integration

## Overview
This guide provides a quick introduction to implementing the AI Todo Chatbot Integration feature, including setup, key components, and testing instructions.

## Prerequisites
- Python 3.11+
- Node.js 18+ and npm/yarn
- Access to Cohere API (with API key)
- PostgreSQL database (Neon Serverless recommended)
- Existing project dependencies (FastAPI, Next.js, Better Auth, SQLModel)

## Setup Instructions

### 1. Environment Configuration
Set up the required environment variables:

```bash
# Backend (.env file in backend directory)
COHERE_API_KEY=your_cohere_api_key_here
DATABASE_URL=postgresql://username:password@host:port/database_name
SECRET_KEY=your_secret_key_for_jwt_tokens
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 2. Backend Setup
Install backend dependencies and run database migrations:

```bash
cd backend
pip install -r requirements.txt
alembic upgrade head  # Run database migrations
```

### 3. Frontend Setup
Install frontend dependencies:

```bash
cd frontend
npm install  # or yarn install
```

## Key Components

### 1. AI Service (`backend/src/services/ai_service.py`)
Handles communication with the Cohere API and manages tool calling:

```python
from cohere import Client
from typing import Dict, Any

class AIService:
    def __init__(self, api_key: str):
        self.client = Client(api_key=api_key)
    
    async def process_message(
        self, 
        user_message: str, 
        user_id: str, 
        conversation_history: list = None
    ) -> Dict[str, Any]:
        """
        Process a user message through the AI model with tool calling.
        
        Args:
            user_message: The message from the user
            user_id: ID of the authenticated user
            conversation_history: Previous messages in the conversation
            
        Returns:
            Dictionary containing AI response and any tool calls made
        """
        # Implementation details...
```

### 2. Tool Definitions (`backend/src/tools/`)
Contains tools that the AI can call to perform actions:

```python
# backend/src/tools/todo_tools.py
from typing import Dict, Any
from backend.src.services.todo_service import TodoService

def add_todo_tool(user_id: str, title: str, description: str = None) -> Dict[str, Any]:
    """Tool for adding a new todo item."""
    # Implementation to add a todo item
    pass

def update_todo_tool(todo_id: str, title: str = None, completed: bool = None) -> Dict[str, Any]:
    """Tool for updating an existing todo item."""
    # Implementation to update a todo item
    pass

# More tool definitions...
```

### 3. Chat Endpoint (`backend/src/api/routes/chat.py`)
Handles chat requests and orchestrates the AI interaction:

```python
from fastapi import APIRouter, Depends, HTTPException
from backend.src.api.deps import get_current_user
from backend.src.services.chat_service import ChatService

router = APIRouter()

@router.post("/chat")
async def chat_endpoint(
    request: ChatRequest, 
    current_user = Depends(get_current_user),
    chat_service: ChatService = Depends()
):
    """
    Main endpoint for chat interactions with the AI assistant.
    """
    try:
        result = await chat_service.process_chat_message(
            user_id=current_user.id,
            message=request.message,
            conversation_id=request.conversation_id
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
```

### 4. Frontend Chat Component (`frontend/src/components/ChatPanel.tsx`)
Provides the UI for the chat interface:

```tsx
import { useState, useRef } from 'react';
import { sendMessage } from '../services/chat';

const ChatPanel = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    // Add user message to UI
    const userMessage = { sender: 'user', content: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Send message to backend
      const response = await sendMessage(inputValue);
      
      // Add AI response to UI
      setMessages(prev => [...prev, {
        sender: 'ai',
        content: response.response,
        toolCalls: response.tool_calls
      }]);
    } catch (error) {
      // Handle error
      setMessages(prev => [...prev, {
        sender: 'system',
        content: 'Sorry, there was an error processing your request.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Rest of component implementation...
};
```

## Testing

### Unit Tests
Run backend unit tests:
```bash
cd backend
pytest tests/unit/ -v
```

Run frontend unit tests:
```bash
cd frontend
npm test  # or yarn test
```

### Integration Tests
Run backend integration tests:
```bash
cd backend
pytest tests/integration/ -v
```

### End-to-End Tests
Run frontend integration tests:
```bash
cd frontend
npm run test:e2e  # or yarn test:e2e
```

## Key Implementation Steps

### 1. Implement the AI Service
- Set up Cohere client with your API key
- Define the tool schemas that match your backend functions
- Implement the message processing logic with tool calling

### 2. Create Tool Functions
- Implement functions for each todo operation (add, update, delete, etc.)
- Ensure each tool validates user permissions
- Handle errors appropriately and return meaningful responses

### 3. Connect the Chat Endpoint
- Integrate the AI service with the chat endpoint
- Handle conversation persistence
- Implement proper error handling and validation

### 4. Develop the Frontend UI
- Create the floating chatbot button
- Implement the chat panel component
- Connect to the backend API
- Handle loading states and errors gracefully

## Best Practices

### Security
- Always validate JWT tokens in chat endpoints
- Ensure tools verify user permissions before performing actions
- Sanitize all inputs before passing to tools
- Log all AI interactions for audit purposes

### Performance
- Cache frequently used AI model responses where appropriate
- Implement proper pagination for conversation history
- Monitor API usage and implement rate limiting if needed

### Error Handling
- Gracefully handle Cohere API failures
- Provide meaningful error messages to users
- Implement retry logic for transient failures
- Log errors for debugging and monitoring

## Troubleshooting

### Common Issues
1. **Cohere API Connection Errors**: Verify your API key and network connectivity
2. **Authentication Failures**: Check JWT token validity and expiration
3. **Tool Call Failures**: Ensure tool schemas match function signatures
4. **Database Connection Issues**: Verify database URL and credentials

### Debugging Tips
- Enable detailed logging in the AI service for debugging tool calls
- Use the Cohere Playground to test prompts before implementing
- Monitor the conversation history in the database to track issues