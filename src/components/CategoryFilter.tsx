import { tagDotColor } from "../lib/colors";

interface TagCount {
  name: string;
  color: string;
  count: number;
}

interface CategoryFilterProps {
  tags: TagCount[];
  selected: string[];
  onToggle: (name: string) => void;
  onClear: () => void;
  totalCount: number;
}

export default function CategoryFilter({
  tags,
  selected,
  onToggle,
  onClear,
  totalCount,
}: CategoryFilterProps) {
  const sorted = [...tags].sort((a, b) => b.count - a.count);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* "All" pill */}
      <button
        onClick={onClear}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
          selected.length === 0
            ? "bg-gray-900 text-white shadow-sm"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        Todos
        <span
          className={`inline-flex items-center justify-center rounded-full px-1.5 py-0 text-[10px] font-semibold ${
            selected.length === 0
              ? "bg-gray-700 text-gray-200"
              : "bg-gray-200 text-gray-500"
          }`}
        >
          {totalCount}
        </span>
      </button>

      {/* Individual tags */}
      {sorted.map((tag) => {
        const isActive = selected.includes(tag.name);
        return (
          <button
            key={tag.name}
            onClick={() => onToggle(tag.name)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
              isActive
                ? "bg-gray-900 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {/* Color dot */}
            <span
              className={`h-1.5 w-1.5 rounded-full ${tagDotColor(tag.color)}`}
            />
            {tag.name}
            <span
              className={`inline-flex items-center justify-center rounded-full px-1.5 py-0 text-[10px] font-semibold ${
                isActive
                  ? "bg-gray-700 text-gray-200"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {tag.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
