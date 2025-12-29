import { useMemo } from 'react';
import { useTodoStore } from '../store/todoStore';
import TodoItem from './TodoItem';

export default function TodoList() {
  const { todos, filter, sort, searchQuery } = useTodoStore();

  const filteredAndSortedTodos = useMemo(() => {
    let result = [...todos];

    if (searchQuery.trim()) {
      result = result.filter((todo) =>
        todo.text.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filter === 'active') {
      result = result.filter((todo) => !todo.completed);
    } else if (filter === 'completed') {
      result = result.filter((todo) => todo.completed);
    }

    if (sort === 'oldest') {
      result.sort((a, b) => a.createdAt - b.createdAt);
    } else {
      result.sort((a, b) => b.createdAt - a.createdAt);
    }

    return result;
  }, [todos, filter, sort, searchQuery]);

  if (filteredAndSortedTodos.length === 0) {
    return (
      <div className="card-candy text-center py-12">
        <div className="text-6xl mb-4">✦</div>
        <p className="text-xl text-candy-pink font-medium">
          {searchQuery
            ? 'Ничего не найдено'
            : todos.length === 0
            ? 'Пока тут пусто — добавьте что-нибудь милое ✦'
            : 'Нет задач с таким фильтром'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 scrollbar-candy max-h-[600px] overflow-y-auto pr-2">
      {filteredAndSortedTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
