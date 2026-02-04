# API Contract: AI Chat Endpoint

## Overview
This document specifies the API contract for the AI chat endpoint that integrates with the Cohere API for natural language processing and tool calling.

## Endpoint: POST /api/chat

### Description
Processes user messages through the AI assistant and returns appropriate responses. This endpoint handles natural language processing, tool calling for todo operations, and maintains conversation context.

### Request Headers
- `Authorization: Bearer {jwt_token}` (Required): JWT token for user authentication
- `Content-Type: application/json` (Required): Specifies JSON payload format

### Request Body
```json
{
  "message": "Add a task to buy groceries",
  "conversation_id": "uuid-string-or-null"
}
```

#### Request Body Fields
- `message` (string, required): The user's message to the AI assistant
- `conversation_id` (string, optional): UUID of an existing conversation to continue, or null for a new conversation

### Response Codes
- `200 OK`: Successfully processed the message and returned a response
- `400 Bad Request`: Invalid request format or missing required fields
- `401 Unauthorized`: Invalid or missing authentication token
- `403 Forbidden`: User does not have permission to access this resource
- `422 Unprocessable Entity`: AI processing error or invalid tool call
- `500 Internal Server Error`: Unexpected server error during processing

### Successful Response (200 OK)
```json
{
  "conversation_id": "uuid-string",
  "response": "I've added the task 'buy groceries' to your todo list.",
  "tool_calls": [
    {
      "name": "add_todo",
      "arguments": {
        "title": "buy groceries",
        "description": null
      },
      "result": {
        "success": true,
        "todo_id": "uuid-string"
      }
    }
  ],
  "follow_up_required": false
}
```

#### Response Fields
- `conversation_id` (string): UUID of the conversation (newly created or continued)
- `response` (string): The AI-generated response to the user
- `tool_calls` (array): Array of tools called by the AI during processing (may be empty)
- `follow_up_required` (boolean): Indicates if the AI needs additional input from the user

### Error Response (4xx/5xx)
```json
{
  "error": "Error message describing what went wrong",
  "code": "ERROR_CODE"
}
```

#### Error Response Fields
- `error` (string): Human-readable description of the error
- `code` (string): Machine-readable error code

### Example Requests

#### Example 1: Adding a new todo
```json
{
  "message": "Add a task to buy groceries",
  "conversation_id": null
}
```

#### Example 2: Continuing a conversation
```json
{
  "message": "Mark the first task as complete",
  "conversation_id": "a1b2c3d4-e5f6-7890-1234-567890abcdef"
}
```

### Security Considerations
- All requests must include a valid JWT token
- Users can only access their own conversation history
- Tool calls are validated to ensure user permissions
- Rate limiting should be applied to prevent abuse

### Performance Expectations
- Response time: <2 seconds for typical requests
- The endpoint should handle AI service timeouts gracefully
- Conversation history should be efficiently loaded and stored