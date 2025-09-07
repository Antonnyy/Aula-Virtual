export default function CourseFilters({
  search,
  onSearchChange,
  category,
  setCategory,
  categories,
  level,
  setLevel,
  levels,
  popularity,
  setPopularity,
  popularities,
}) {
  return (
    <div className="w-full max-w-4xl">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {/* Categoría */}
        <div className="relative">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="appearance-none rounded-md border border-gray-300 bg-white px-4 py-2 pr-9 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          >
            {categories.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          {/* caret */}
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
            ▼
          </span>
        </div>

        {/* Nivel */}
        <div className="relative">
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="appearance-none rounded-md border border-gray-300 bg-white px-4 py-2 pr-9 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          >
            {levels.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
            ▼
          </span>
        </div>

        {/* Popularidad */}
        <div className="relative">
          <select
            value={popularity}
            onChange={(e) => setPopularity(e.target.value)}
            className="appearance-none rounded-md border border-gray-300 bg-white px-4 py-2 pr-9 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          >
            {popularities.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
            ▼
          </span>
        </div>

        {/* Buscar */}
        <div className="flex items-center">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-40 md:w-56 rounded-l-md border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-900"
            />
          </div>
          <button
            onClick={() => {}}
            className="inline-flex items-center gap-2 rounded-r-md bg-green-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-green-800 transition-colors"
          >
            {/* ícono lupa */}
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
            Buscar
          </button>
        </div>
      </div>
    </div>
  );
}
