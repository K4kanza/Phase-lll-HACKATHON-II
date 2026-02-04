// frontend/src/components/todos/TodoItem.tsx
import React, { useState } from 'react';

interface TodoItemProps {
  id: string;
  index: number;
  title: string;
  description?: string;
  completed: boolean;
  onToggle: (id: string, completed: boolean) => void;
  onEdit: (id: string, title: string, description?: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  id,
  index,
  title,
  description,
  completed,
  onToggle,
  onEdit,
  onDelete
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editDescription, setEditDescription] = useState(description || '');

  const handleSave = () => {
    onEdit(id, editTitle, editDescription);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(title);
    setEditDescription(description || '');
    setIsEditing(false);
  };

  return (
    <div className={`p-4 mb-2 rounded-lg shadow ${completed ? 'bg-green-50' : 'bg-white'}`}>
      {isEditing ? (
        <div className="space-y-2">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full p-2 border rounded"
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full p-2 border rounded"
            rows={2}
          />
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-start">
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => onToggle(id, e.target.checked)}
              className="mt-1 mr-2 h-5 w-5 text-indigo-600 rounded"
            />
            <div className="flex-1">
              <h3 className={`text-lg font-semibold ${completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                {title}
              </h3>
              <div className="flex items-center flex-wrap gap-2 mt-1">
                <span className="text-[10px] bg-indigo-600 text-white font-bold px-2 py-0.5 rounded shadow-sm uppercase tracking-tight">
                  ID: {index}
                </span>
                {completed && (
                  <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded border border-green-200 uppercase">
                    Done
                  </span>
                )}
              </div>
              {description && (
                <p className={`mt-2 text-sm ${completed ? 'line-through text-gray-400' : 'text-gray-600'}`}>
                  {description}
                </p>
              )}
            </div>
            <div className="flex space-x-1 ml-2">
              <button
                onClick={() => setIsEditing(true)}
                className="p-1 text-blue-500 hover:text-blue-700"
                title="Edit"
              >
                ✏️
              </button>
              <button
                onClick={() => onDelete(id)}
                className="p-1 text-red-500 hover:text-red-700"
                title="Delete"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;