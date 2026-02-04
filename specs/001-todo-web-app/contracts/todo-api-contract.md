# API Contract: Todo Web Application

**Feature**: 001-todo-web-app
**Date**: 2026-01-11
**Version**: 1.0.0

## Overview

REST API contract for the Todo Web Application backend. All endpoints require authentication via JWT token in the Authorization header, except for authentication endpoints.

## Authentication

All endpoints except `/auth/signup` and `/auth/signin` require a valid JWT token in the Authorization header:

```
Authorization: Bearer {jwt_token}
```

## Endpoints

### Authentication

#### POST /auth/signup
**Purpose**: Register a new user account

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "first_name": "John",
  "last_name": "Doe"
}
```

**Responses**:
- 201 Created: User successfully registered
- 400 Bad Request: Invalid input data
- 409 Conflict: Email already exists

#### POST /auth/signin
**Purpose**: Authenticate user and return JWT token

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Responses**:
- 200 OK: Authentication successful, returns user data and token
- 400 Bad Request: Invalid input data
- 401 Unauthorized: Invalid credentials

#### POST /auth/signout
**Purpose**: Invalidate user session

**Request Headers**:
```
Authorization: Bearer {jwt_token}
```

**Responses**:
- 200 OK: Successfully signed out
- 401 Unauthorized: Invalid or expired token

### Todos

#### GET /todos
**Purpose**: Retrieve all todos for the authenticated user

**Request Headers**:
```
Authorization: Bearer {jwt_token}
```

**Query Parameters**:
- `completed` (optional): Filter by completion status (true/false)
- `limit` (optional): Limit number of results (default: 50)
- `offset` (optional): Offset for pagination (default: 0)

**Responses**:
- 200 OK: Returns list of todos
- 401 Unauthorized: Invalid or expired token

#### POST /todos
**Purpose**: Create a new todo for the authenticated user

**Request Headers**:
```
Authorization: Bearer {jwt_token}
```

**Request Body**:
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false
}
```

**Responses**:
- 201 Created: Todo successfully created, returns created todo
- 400 Bad Request: Invalid input data
- 401 Unauthorized: Invalid or expired token

#### GET /todos/{id}
**Purpose**: Retrieve a specific todo by ID

**Request Headers**:
```
Authorization: Bearer {jwt_token}
```

**Path Parameters**:
- `id`: UUID of the todo to retrieve

**Responses**:
- 200 OK: Returns the requested todo
- 401 Unauthorized: Invalid or expired token
- 404 Not Found: Todo not found or doesn't belong to user

#### PUT /todos/{id}
**Purpose**: Update an existing todo

**Request Headers**:
```
Authorization: Bearer {jwt_token}
```

**Path Parameters**:
- `id`: UUID of the todo to update

**Request Body**:
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

**Responses**:
- 200 OK: Todo successfully updated, returns updated todo
- 400 Bad Request: Invalid input data
- 401 Unauthorized: Invalid or expired token
- 404 Not Found: Todo not found or doesn't belong to user

#### DELETE /todos/{id}
**Purpose**: Delete a specific todo by ID

**Request Headers**:
```
Authorization: Bearer {jwt_token}
```

**Path Parameters**:
- `id`: UUID of the todo to delete

**Responses**:
- 204 No Content: Todo successfully deleted
- 401 Unauthorized: Invalid or expired token
- 404 Not Found: Todo not found or doesn't belong to user