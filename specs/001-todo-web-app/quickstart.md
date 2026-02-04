# Quickstart Guide: Todo Web Application

**Feature**: 001-todo-web-app
**Date**: 2026-01-11

## Overview

This guide provides instructions to quickly set up and run the Todo Web Application for development.

## Prerequisites

- Python 3.11+
- Node.js 18+
- npm or yarn
- Neon PostgreSQL account
- Git

## Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your Neon PostgreSQL connection details and other configurations.

4. Run database migrations:
   ```bash
   alembic upgrade head
   ```

5. Start the backend server:
   ```bash
   uvicorn src.main:app --reload --port 8000
   ```

The backend API will be available at `http://localhost:8000`.

## Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install JavaScript dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Update the `.env.local` file with your backend API URL and other configurations.

4. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

The frontend application will be available at `http://localhost:3000`.

## Running Both Together

For the complete application experience, run both the backend and frontend servers simultaneously.

## API Documentation

Once the backend is running, API documentation is available at:
- `http://localhost:8000/docs` (Swagger UI)
- `http://localhost:8000/redoc` (Redoc)

## Testing

### Backend Tests
Run backend tests using pytest:
```bash
cd backend
pytest
```

### Frontend Tests
Run frontend tests:
```bash
cd frontend
npm test
# or
yarn test
```

## Building for Production

### Backend
```bash
cd backend
pip install -r requirements.txt
# Deploy with your preferred WSGI/ASGI server
```

### Frontend
```bash
cd frontend
npm run build
npm start
# or
yarn build
yarn start
```