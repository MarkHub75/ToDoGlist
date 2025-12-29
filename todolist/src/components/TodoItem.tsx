import { useState } from 'react';
import { Trash2, Edit2, Check, X } from 'lucide-react';
import { useTodoStore } from '../store/todoStore';
import type { Todo } from '../types';

export default function TodoItem({ todo }: { todo: Todo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const { toggleTodo, deleteTodo, editTodo } = useTodoStore();

  const handleEdit = () => {
    if (editValue.trim()) {
      editTodo(todo.id, editValue);
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditValue(todo.text);
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
    setShowDeleteConfirm(false);
  };

  return (
    <div className="card-candy animate-slide-up">
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="checkbox-candy mt-1 flex-shrink-0"
        />

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className="input-candy"
                autoFocus
                maxLength={120}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleEdit();
                  if (e.key === 'Escape') handleCancelEdit();
                }}
              />
              <div className="flex gap-2">
                <button onClick={handleEdit} className="btn-candy-secondary flex items-center gap-2">
                  <Check size={16} />
                  Сохранить
                </button>
                <button onClick={handleCancelEdit} className="btn-candy-secondary flex items-center gap-2">
                  <X size={16} />
                  Отмена
                </button>
              </div>
            </div>
          ) : (
            <p
              className={`
                text-lg leading-relaxed break-words
                ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}
              `}
            >
              {todo.text}
            </p>
          )}
        </div>

        {!isEditing && (
          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 rounded-full bg-candy-sky/30 text-candy-sky
                         hover:bg-candy-sky/50 transition-all duration-300
                         hover:scale-110 active:scale-95"
              title="Редактировать"
            >
              <Edit2 size={18} />
            </button>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2 rounded-full bg-candy-rose/30 text-candy-rose
                         hover:bg-candy-rose/50 transition-all duration-300
                         hover:scale-110 active:scale-95"
              title="Удалить"
            >
              <Trash2 size={18} />
            </button>
          </div>
        )}
      </div>

      {showDeleteConfirm && (
        <div className="mt-4 p-4 rounded-2xl bg-candy-rose/10 border-2 border-candy-rose/30">
          <p className="text-candy-rose font-medium mb-3">Удалить эту задачу?</p>
          <div className="flex gap-2">
            <button onClick={handleDelete} className="btn-candy-secondary bg-candy-rose/20 text-candy-rose border-candy-rose/40">
              Да, удалить
            </button>
            <button onClick={() => setShowDeleteConfirm(false)} className="btn-candy-secondary">
              Отмена
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
