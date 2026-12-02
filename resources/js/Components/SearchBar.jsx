
import { Search, X } from 'lucide-react'

function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full sm:max-w-sm">

      {/* Icono de búsqueda */}
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-blue-900/50 dark:text-blue-300/70" />

      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar evento por nombre…"
        aria-label="Buscar evento por nombre"
        className="w-full rounded-full border border-blue-200 bg-white py-3 pl-12 pr-11 text-blue-950 placeholder:text-blue-900/40 shadow-sm transition-all focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100 [&::-webkit-search-cancel-button]:hidden dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-blue-400 dark:focus:ring-blue-900/40"
      />

      {/* Botón para limpiar búsqueda */}
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-blue-900/60 transition-colors hover:bg-blue-50 hover:text-blue-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
          aria-label="Limpiar búsqueda"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

export default SearchBar
