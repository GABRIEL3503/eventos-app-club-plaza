
import { Link } from '@inertiajs/react'
import { ArrowLeft, CalendarDays, Clock, MapPin, User } from 'lucide-react'
import { formatDate, formatPrice } from '../utils/format'

// Página de detalle del evento
function EventPage({ event, actions }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 text-slate-900 dark:text-slate-100 sm:px-6 lg:px-8">

      {/* Encabezado y acciones */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/eventos"
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-blue-950 transition-colors hover:bg-blue-50 dark:text-blue-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4 text-blue-700 dark:text-blue-400" />
          Volver a eventos
        </Link>

        {actions}
      </div>

      {/* Tarjeta principal */}
      <div className="mt-4 overflow-hidden rounded-3xl bg-white shadow-xl shadow-blue-950/5 ring-1 ring-blue-100 dark:bg-slate-800 dark:ring-slate-700">

        <img
          src={event.image_url}
          alt={event.title}
          className="aspect-[16/7] w-full object-cover"
        />

        <div className="p-6 sm:p-10">

          {/* Categoría */}
          <span className="inline-block rounded-full border border-blue-200/60 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-blue-800 uppercase dark:border-blue-800 dark:bg-slate-700 dark:text-blue-200">
            {event.category?.name}
          </span>

          {/* Título y descripción */}
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-blue-950 dark:text-blue-100 sm:text-4xl">
            {event.title}
          </h1>

          <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {event.description}
          </p>

          {/* Información del evento */}
          <ul className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-blue-100/80 py-4 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300">

            <li className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-blue-400 dark:text-blue-300" />
              <span className="capitalize">{formatDate(event.date)}</span>
            </li>

            <li className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-400 dark:text-blue-300" />
              <span>{event.location}</span>
            </li>

            {event.user && (
              <li className="flex items-center gap-2">
                <User className="h-5 w-5 text-blue-400 dark:text-blue-300" />
                <span>Organiza: {event.user.name}</span>
              </li>
            )}

            <li className="ml-auto rounded-xl border border-blue-200/80 bg-blue-50 px-3 py-1 font-display text-base font-extrabold text-blue-950 dark:border-slate-600 dark:bg-slate-700 dark:text-blue-100 sm:ml-0">
              {formatPrice(event.price)}
            </li>
          </ul>

          {/* Próximamente más información */}
          <div className="mt-8 flex flex-col items-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-6 py-10 text-center dark:border-slate-600 dark:bg-slate-700/40">

            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-500 ring-4 ring-blue-50 dark:bg-slate-600 dark:text-blue-300 dark:ring-slate-700">
              <Clock className="h-6 w-6" />
            </span>

            <h2 className="mt-4 font-display text-xl font-bold text-blue-950 dark:text-blue-100">
              Próximamente más información
            </h2>

            <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Estamos preparando el detalle completo de este evento: recorrido, cronograma e inscripción.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EventPage
