import { useState } from 'react';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import type { Category } from '../../types';

interface CategoryFilterProps {
  categories: Category[];
  selected: number[];
  onChange: (ids: number[]) => void;
  loading: boolean;
}

export default function CategoryFilter({
  categories,
  selected,
  onChange,
  loading,
}: CategoryFilterProps) {
  const [open, setOpen] = useState(true);

  const handleToggle = (id: number) => {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-5 bg-gray-200 rounded animate-pulse w-28" />
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
        aria-expanded={open}
        aria-label="Toggle category filters"
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
          Categories
        </span>
        <ChevronDown
          className={`w-4 h-4 text-gray-500 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-2 animate-slide-down">
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center gap-2.5 cursor-pointer group py-1"
            >
              <input
                type="checkbox"
                checked={selected.includes(cat.id)}
                onChange={() => handleToggle(cat.id)}
                className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 focus:ring-offset-0 cursor-pointer accent-emerald-600"
                aria-label={`Filter by ${cat.name}`}
              />
              <span className="text-sm text-gray-700 group-hover:text-emerald-600 transition-colors">
                {cat.name}
              </span>
            </label>
          ))}
          {selected.length > 0 && (
            <button
              onClick={() => onChange([])}
              className="mt-2 text-xs text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
              aria-label="Clear all category filters"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
}
