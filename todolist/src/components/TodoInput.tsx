import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTodoStore } from '../store/todoStore';

export default function TodoInput() {
  const [inputValue, setInputValue] = useState('');
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTodo(inputValue);
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Добавьте новую задачу…"
        className="input-candy flex-1"
        maxLength={120}
      />
      <button
        type="submit"
        disabled={!inputValue.trim()}
        className="btn-candy flex items-center gap-2 whitespace-nowrap"
      >
        <Plus size={20} />
        Добавить
      </button>
    </form>
  );
}
