// frontend/src/pages/todos/index.tsx
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import TodoList from '../../components/todos/TodoList';

interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  user_id: string;
  created_at: string;
  updated_at: string;
}

const TodosPage = () => {
  const router = useRouter();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check if user is authenticated (in a real app, we'd use the auth context)
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      // Redirect to sign in if not authenticated
      router.push('/signin');
      return;
    }

    // Load todos (in a real app, we'd fetch from the API)
    fetchTodos();
  }, [router]);

  // Listen for real-time updates from chatbot
  useEffect(() => {
    const handleRefresh = () => {
      console.log('Refreshing todos due to chatbot action...');
      fetchTodos();
    };
    window.addEventListener('REFRESH_TODOS', handleRefresh);
    return () => window.removeEventListener('REFRESH_TODOS', handleRefresh);
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem('auth_token');
      if (token === 'demo-token-bypass-active') {
        const mockTodos = [
          {
            id: '1',
            title: 'Welcome to the Demo!',
            description: 'This is a mock task for testing.',
            completed: false,
            user_id: 'demo-user-id',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            title: 'Build something amazing',
            description: 'FastAPI + Next.js is a great combo.',
            completed: true,
            user_id: 'demo-user-id',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];
        setTodos(mockTodos);
        return;
      }

      const apiClient = (await import('../../utils/apiClient')).default;
      const response = await apiClient.get('/todos/');
      setTodos(response.data);
    } catch (err) {
      setError('Failed to load todos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (title: string, description?: string) => {
    const token = localStorage.getItem('auth_token');
    if (token === 'demo-token-bypass-active') {
      const newTodo = {
        id: Math.random().toString(36).substr(2, 9),
        title,
        description,
        completed: false,
        user_id: 'demo-user-id',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      setTodos([newTodo, ...todos]);
      return;
    }

    try {
      const apiClient = (await import('../../utils/apiClient')).default;
      const response = await apiClient.post('/todos/', {
        title,
        description,
        completed: false
      });
      setTodos([response.data, ...todos]);
    } catch (err) {
      setError('Failed to add todo');
      console.error(err);
    }
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    // Optimistic update
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed } : todo
    ));

    const token = localStorage.getItem('auth_token');
    if (token === 'demo-token-bypass-active') {
      return; // Already updated optimistically
    }

    try {
      const apiClient = (await import('../../utils/apiClient')).default;
      await apiClient.put(`/todos/${id}`, {
        completed,
        title: todos.find(t => t.id === id)?.title,
        description: todos.find(t => t.id === id)?.description
      });
    } catch (err) {
      setError('Failed to update todo');
      // Revert optimistic update
      fetchTodos();
      console.error(err);
    }
  };

  const editTodo = async (id: string, title: string, description?: string) => {
    // Optimistic update
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, title, description } : todo
    ));

    const token = localStorage.getItem('auth_token');
    if (token === 'demo-token-bypass-active') {
      return; // Already updated optimistically
    }

    try {
      const apiClient = (await import('../../utils/apiClient')).default;
      // We need to send the completed status as well if the API expects the full object
      const currentTodo = todos.find(t => t.id === id);
      await apiClient.put(`/todos/${id}`, {
        title,
        description,
        completed: currentTodo?.completed
      });
    } catch (err) {
      setError('Failed to edit todo');
      fetchTodos();
      console.error(err);
    }
  };

  const deleteTodo = async (id: string) => {
    // Optimistic update
    setTodos(todos.filter(todo => todo.id !== id));

    const token = localStorage.getItem('auth_token');
    if (token === 'demo-token-bypass-active') {
      return;
    }

    try {
      const apiClient = (await import('../../utils/apiClient')).default;
      await apiClient.delete(`/todos/${id}`);
    } catch (err) {
      setError('Failed to delete todo');
      fetchTodos();
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading todos...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800">My Todos</h1>
        <p className="text-gray-600 mt-2">Manage your tasks efficiently</p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      <div className="max-w-2xl mx-auto bg-gray-50 p-6 rounded-lg shadow">
        <TodoList
          todos={todos}
          onAdd={addTodo}
          onToggle={toggleTodo}
          onEdit={editTodo}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  );
};

export default TodosPage;