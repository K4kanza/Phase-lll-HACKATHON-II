// frontend/src/components/todos/TodoList.tsx
import React from 'react';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';

interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
  onAdd: (title: string, description?: string) => void;
  onToggle: (id: string, completed: boolean) => void;
  onEdit: (id: string, title: string, description?: string) => void;
  onDelete: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onAdd, onToggle, onEdit, onDelete }) => {
  return (
    <div>
      <TodoForm onSubmit={onAdd} />
      <div>
        {todos.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No todos yet. Add one above!</div>
        ) : (
          todos.map((todo, index) => (
            <TodoItem
              key={todo.id}
              id={todo.id}
              index={index + 1}
              title={todo.title}
              description={todo.description}
              completed={todo.completed}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;