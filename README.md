# Todo Web Application with AI Chatbot Integration

A full-stack todo application built with Python (FastAPI) for the backend and Next.js for the frontend, featuring an AI-powered chatbot for natural language task management.

## Features

- User authentication (signup/signin)
- Todo management (create, read, update, delete)
- Mark todos as complete/incomplete
- User-specific data isolation
- Responsive UI for desktop and mobile
- **NEW**: AI-powered chatbot for natural language task management
- **NEW**: Cohere API integration for advanced natural language processing
- **NEW**: Floating chat interface for seamless user experience

## Tech Stack

### Backend
- Python 3.11+
- FastAPI
- SQLModel
- Neon PostgreSQL
- Better Auth
- Cohere API for AI processing

### Frontend
- Next.js 14+
- React 18+
- TypeScript
- Tailwind CSS

## AI Chatbot Integration

The application now features an AI-powered chatbot that allows users to manage their todo lists using natural language. The chatbot leverages the Cohere API for natural language processing and tool calling, enabling users to add, update, delete, and mark tasks as complete using conversational commands.

### Using the AI Chatbot

Once the application is running, you'll see a floating chatbot button in the bottom right corner of the screen. Click it to open the chat panel and start interacting with your todo list using natural language commands such as:

- "Add a task to buy groceries"
- "Mark the first task as complete"
- "Show me my tasks"
- "Delete the task 'walk the dog'"
- "Update the task 'buy groceries' to 'buy milk and bread'"

### AI Chatbot Architecture

The AI Chatbot is built with:
- **AI Framework**: Cohere API for natural language processing and tool invocation
- **Backend**: Python/FastAPI with secure tool calling patterns
- **Database**: Neon Serverless PostgreSQL for conversation persistence
- **Frontend**: React/Next.js with floating chat interface
- **Authentication**: JWT-based with user isolation

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 18+
- npm or yarn
- Neon PostgreSQL account

### Backend Setup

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

### Frontend Setup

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

## License

This project is licensed under the MIT License.
