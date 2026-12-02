
import { Link, router } from '@inertiajs/react'
import { Pencil, Trash2 } from 'lucide-react'

// Botones Editar / Eliminar. Solo se muestran si el backend dio permiso
function EventActions({ eventId, can, size = 'md' }) {
  const destroy = () => {
    if (confirm('¿Seguro que querés eliminar este evento?')) {
      router.delete(`/eventos/${eventId}`, { preserveScroll: true })
    }
  }

  if (!can?.update && !can?.delete) return null

  const pad = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'

  return (
    <div className="flex items-center gap-2">
      {can.update && (
        <Link
          href={`/eventos/${eventId}/editar`}
          className={`inline-flex items-center gap-1.5 rounded-full border border-blue-200 font-semibold text-blue-900 transition-colors hover:bg-blue-50 dark:border-blue-700 dark:text-blue-200 dark:hover:bg-slate-700 ${pad}`}
        >
          <Pencil className="h-4 w-4" />
          Editar
        </Link>
      )}

      {can.delete && (
        <button
          type="button"
          onClick={destroy}
          className={`inline-flex items-center gap-1.5 rounded-full border border-red-200 font-semibold text-red-700 transition-colors hover:bg-red-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950/40 ${pad}`}
        >
          <Trash2 className="h-4 w-4" />
          Eliminar
        </button>
      )}
    </div>
  )
}

export default EventActions
