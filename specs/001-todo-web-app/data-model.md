# Data Model: Todo Web Application

**Feature**: 001-todo-web-app
**Date**: 2026-01-11

## User Entity

**Fields**:
- `id` (UUID, primary key): Unique identifier for the user
- `email` (String, unique, not null): User's email address for authentication
- `password_hash` (String, not null): Hashed password for authentication
- `first_name` (String, nullable): User's first name
- `last_name` (String, nullable): User's last name
- `created_at` (DateTime, not null): Timestamp when the user account was created
- `updated_at` (DateTime, not null): Timestamp when the user account was last updated

**Validation Rules**:
- Email must be a valid email format
- Email must be unique across all users
- Password must meet minimum strength requirements (at least 8 characters)
- First and last names must not exceed 50 characters each

**Relationships**:
- One-to-many relationship with Todo entity (one user can have many todos)

## Todo Entity

**Fields**:
- `id` (UUID, primary key): Unique identifier for the todo
- `title` (String, not null): Title or description of the todo
- `description` (Text, nullable): Detailed description of the todo
- `completed` (Boolean, not null, default: false): Status indicating if the todo is completed
- `user_id` (UUID, foreign key, not null): Reference to the user who owns this todo
- `created_at` (DateTime, not null): Timestamp when the todo was created
- `updated_at` (DateTime, not null): Timestamp when the todo was last updated

**Validation Rules**:
- Title must not be empty
- Title must not exceed 200 characters
- Description must not exceed 1000 characters
- User_id must reference an existing user

**State Transitions**:
- `incomplete` → `completed`: When user marks the todo as complete
- `completed` → `incomplete`: When user marks the todo as incomplete

**Relationships**:
- Many-to-one relationship with User entity (many todos belong to one user)