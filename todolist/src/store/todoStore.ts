import { create } from 'zustand';
import type { Todo, FilterType, SortType, Toast } from '../types';

interface TodoState {
  todos: Todo[];
  filter: FilterType;
  sort: SortType;
  searchQuery: string;
  toasts: Toast[];

  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;
  setFilter: (filter: FilterType) => void;
  setSort: (sort: SortType) => void;
  setSearchQuery: (query: string) => void;
  addToast: (message: string, type: 'success' | 'error') => void;
  removeToast: (id: string) => void;
}

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  filter: 'all',
  sort: 'newest',
  searchQuery: '',
  toasts: [],

  addTodo: (text: string) => {
    const trimmedText = text.trim();

    if (!trimmedText) {
      set((state) => ({
        toasts: [
          ...state.toasts,
          {
            id: Date.now().toString(),
            message: 'Задача не может быть пустой',
            type: 'error',
          },
        ],
      }));
      return;
    }

    if (trimmedText.length > 120) {
      set((state) => ({
        toasts: [
          ...state.toasts,
          {
            id: Date.now().toString(),
            message: 'Задача слишком длинная (максимум 120 символов)',
            type: 'error',
          },
        ],
      }));
      return;
    }

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: trimmedText,
      completed: false,
      createdAt: Date.now(),
    };

    set((state) => ({
      todos: [newTodo, ...state.todos],
      toasts: [
        ...state.toasts,
        {
          id: Date.now().toString() + '-success',
          message: 'Задача добавлена! ✨',
          type: 'success',
        },
      ],
    }));
  },

  toggleTodo: (id: string) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    })),

  deleteTodo: (id: string) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
      toasts: [
        ...state.toasts,
        {
          id: Date.now().toString(),
          message: 'Задача удалена',
          type: 'success',
        },
      ],
    })),

  editTodo: (id: string, text: string) => {
    const trimmedText = text.trim();

    if (!trimmedText) {
      set((state) => ({
        toasts: [
          ...state.toasts,
          {
            id: Date.now().toString(),
            message: 'Задача не может быть пустой',
            type: 'error',
          },
        ],
      }));
      return;
    }

    if (trimmedText.length > 120) {
      set((state) => ({
        toasts: [
          ...state.toasts,
          {
            id: Date.now().toString(),
            message: 'Задача слишком длинная (максимум 120 символов)',
            type: 'error',
          },
        ],
      }));
      return;
    }

    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, text: trimmedText } : todo
      ),
      toasts: [
        ...state.toasts,
        {
          id: Date.now().toString(),
          message: 'Задача обновлена! ✨',
          type: 'success',
        },
      ],
    }));
  },

  setFilter: (filter: FilterType) => set({ filter }),
  setSort: (sort: SortType) => set({ sort }),
  setSearchQuery: (query: string) => set({ searchQuery: query }),

  addToast: (message: string, type: 'success' | 'error') =>
    set((state) => ({
      toasts: [
        ...state.toasts,
        {
          id: Date.now().toString(),
          message,
          type,
        },
      ],
    })),

  removeToast: (id: string) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    })),
}));
