import { Search, ArrowUpDown } from 'lucide-react';
import { useTodoStore } from '../store/todoStore';
import type { FilterType, SortType } from '../types';

export default function TodoFilters() {
  const { filter, sort, searchQuery, setFilter, setSort, setSearchQuery } = useTodoStore();

  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'Все' },
    { value: 'active', label: 'Активные' },
    { value: 'completed', label: 'Выполненные' },
  ];

  return (
    <div className="space-y-4 mb-6">
      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-candy-pink/50"
          size={20}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск задач…"
          className="input-candy pl-12"
        />
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`
                px-5 py-2 rounded-full font-medium transition-all duration-300
                ${
                  filter === f.value
                    ? 'bg-gradient-to-r from-candy-pink to-candy-rose text-white shadow-candy'
                    : 'bg-white/60 text-candy-pink hover:bg-candy-pink/10'
                }
              `}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <ArrowUpDown size={18} className="text-candy-pink" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortType)}
            className="px-4 py-2 rounded-full bg-white/60 text-candy-pink font-medium
                       border-2 border-candy-pink/20 cursor-pointer
                       transition-all duration-300
                       hover:border-candy-pink focus:outline-none focus:border-candy-pink"
          >
            <option value="newest">Сначала новые</option>
            <option value="oldest">Сначала старые</option>
          </select>
        </div>
      </div>
    </div>
  );
}
