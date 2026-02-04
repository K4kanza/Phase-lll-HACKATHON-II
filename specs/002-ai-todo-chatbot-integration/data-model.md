# Data Model: AI Todo Chatbot Integration

## Overview
This document defines the data models for the AI Todo Chatbot Integration feature, including entities for Todo Items, Users, Chat Sessions, and AI Responses.

## 1. User Entity

### Fields
- `id` (UUID, Primary Key): Unique identifier for the user
- `email` (String, Required): User's email address (used for login)
- `name` (String, Optional): User's display name
- `created_at` (DateTime, Required): Timestamp when the user account was created
- `updated_at` (DateTime, Required): Timestamp when the user account was last updated

### Relationships
- One-to-Many: User has many TodoItems
- One-to-Many: User has many ChatSessions

### Validation Rules
- Email must be a valid email format
- Email must be unique across all users
- Name, if provided, must be between 1 and 100 characters

## 2. TodoItem Entity

### Fields
- `id` (UUID, Primary Key): Unique identifier for the todo item
- `title` (String, Required): Title of the todo item
- `description` (Text, Optional): Detailed description of the todo item
- `completed` (Boolean, Default: False): Status indicating if the task is completed
- `created_at` (DateTime, Required): Timestamp when the todo item was created
- `updated_at` (DateTime, Required): Timestamp when the todo item was last updated
- `user_id` (UUID, Foreign Key): Reference to the user who owns this todo item

### Relationships
- Many-to-One: TodoItem belongs to one User (user_id)

### Validation Rules
- Title must be between 1 and 200 characters
- Description, if provided, must be less than 1000 characters
- A user cannot modify another user's todo items

### State Transitions
- `pending` → `completed`: When a user marks the task as complete
- `completed` → `pending`: When a user reopens the task

## 3. ChatSession Entity

### Fields
- `id` (UUID, Primary Key): Unique identifier for the chat session
- `user_id` (UUID, Foreign Key): Reference to the user who owns this chat session
- `session_title` (String, Optional): Auto-generated title for the chat session based on first message
- `created_at` (DateTime, Required): Timestamp when the chat session was created
- `updated_at` (DateTime, Required): Timestamp when the chat session was last updated

### Relationships
- Many-to-One: ChatSession belongs to one User (user_id)
- One-to-Many: ChatSession has many ChatMessages

### Validation Rules
- A user can only access their own chat sessions
- Session title, if provided, must be between 1 and 200 characters

## 4. ChatMessage Entity

### Fields
- `id` (UUID, Primary Key): Unique identifier for the chat message
- `chat_session_id` (UUID, Foreign Key): Reference to the chat session this message belongs to
- `sender_type` (Enum: 'user' | 'ai'): Indicates whether the message is from user or AI
- `content` (Text, Required): The actual message content
- `tool_calls` (JSON, Optional): Serialized representation of any tools called by the AI
- `tool_responses` (JSON, Optional): Serialized responses from tools called by the AI
- `created_at` (DateTime, Required): Timestamp when the message was created

### Relationships
- Many-to-One: ChatMessage belongs to one ChatSession (chat_session_id)

### Validation Rules
- Content must be between 1 and 10000 characters
- sender_type must be either 'user' or 'ai'
- tool_calls and tool_responses should only be populated when sender_type is 'ai'

## 5. AIResponse Entity (Conceptual)

### Note
The AIResponse entity is more conceptual as responses from the Cohere API will typically be transient and stored as part of ChatMessage content and metadata. However, for analytics and debugging purposes, we might want to consider:

### Potential Fields
- `id` (UUID, Primary Key): Unique identifier for the AI response record
- `request_payload` (JSON): The full request sent to Cohere API
- `response_payload` (JSON): The full response received from Cohere API
- `processing_time_ms` (Integer): Time taken for the AI to process the request
- `model_used` (String): The specific Cohere model used
- `created_at` (DateTime, Required): Timestamp when the response was generated

### Validation Rules
- Used primarily for logging and debugging purposes
- Should not be directly manipulated by user-facing functionality