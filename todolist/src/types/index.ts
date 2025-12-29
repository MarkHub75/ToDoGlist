export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export type FilterType = 'all' | 'active' | 'completed';
export type SortType = 'newest' | 'oldest';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error';
}
