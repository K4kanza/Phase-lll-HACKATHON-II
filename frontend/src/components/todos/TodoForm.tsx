// frontend/src/components/todos/TodoForm.tsx
import React, { useState } from 'react';

interface TodoFormProps {
  onSubmit: (title: string, description?: string) => void;
  onCancel?: () => void;
  initialTitle?: string;
  initialDescription?: string;
  submitButtonText?: string;
}

const TodoForm: React.FC<TodoFormProps> = ({
  onSubmit,
  onCancel,
  initialTitle = '',
  initialDescription = '',
  submitButtonText = 'Add Todo',
}) => {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSubmit(title, description);
      setTitle('');
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-4 bg-white rounded-lg shadow">
      <div className="mb-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Todo title..."
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div className="mb-3">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)..."
          className="w-full p-2 border rounded"
          rows={2}
        />
      </div>
      <div className="flex justify-end space-x-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          {submitButtonText}
        </button>
      </div>
    </form>
  );
};

export default TodoForm;