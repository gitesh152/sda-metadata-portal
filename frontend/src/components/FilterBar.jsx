export default function FilterBar({
  sectors,
  classifications,
  filters,
  onChange,
  onReset,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-4 md:grid-cols-4">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Search</span>
          <input
            value={filters.search}
            onChange={(event) => onChange("search", event.target.value)}
            placeholder="Search title or description"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none ring-0 transition placeholder:text-slate-400 focus:border-teal-500"
          />
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Sector</span>
          <select
            value={filters.sector}
            onChange={(event) => onChange("sector", event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-teal-500"
          >
            <option value="">All sectors</option>
            {sectors.map((sector) => (
              <option key={sector} value={sector}>
                {sector}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Classification</span>
          <select
            value={filters.classification}
            onChange={(event) => onChange("classification", event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-teal-500"
          >
            <option value="">All classifications</option>
            {classifications.map((classification) => (
              <option key={classification} value={classification}>
                {classification}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-end gap-3">
          <button
            type="button"
            onClick={onReset}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Reset filters
          </button>
        </div>
      </div>
    </div>
  );
}
