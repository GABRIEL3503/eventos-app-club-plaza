
import { Link } from '@inertiajs/react'

// Controles de paginación a partir de los links que manda Laravel
function Pagination({ links }) {
  // Si hay una sola página no se muestra nada
  if (!links || links.length <= 3) return null

  return (
    <nav
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
      aria-label="Paginación"
    >
      {links.map((link, i) => {
        // El primero es Anterior y el último Siguiente
        const label =
          i === 0
            ? '‹ Anterior'
            : i === links.length - 1
              ? 'Siguiente ›'
              : link.label

        const base =
          'rounded-full px-4 py-2 text-sm font-semibold transition-colors'

        if (!link.url) {
          return (
            <span
              key={i}
              className={`${base} cursor-not-allowed text-slate-400 dark:text-slate-600`}
            >
              {label}
            </span>
          )
        }

        return (
          <Link
            key={i}
            href={link.url}
            preserveScroll
            className={`${base} ${
              link.active
                ? 'bg-blue-900 text-white dark:bg-blue-700 dark:text-white'
                : 'bg-white text-blue-900 ring-1 ring-blue-200 hover:bg-blue-50 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-700'
            }`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

export default Pagination
